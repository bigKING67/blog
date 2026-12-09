(() => {
	if (window._diagramPanZoomInit) return;
	window._diagramPanZoomInit = true;

	const MIN_SCALE = 0.5;
	const MAX_SCALE = 5;
	const STEP = 1.2;
	const closers = new Set();

	const clamp = (s) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, s));
	const selectTarget = (container) => {
		const isDark = document.documentElement.classList.contains("dark");
		const light = container.querySelector(".mermaid-svg-light svg");
		const dark = container.querySelector(".mermaid-svg-dark svg");
		if (light && dark) return isDark ? dark : light;
		return container.querySelector("svg, img, .diagram-panzoom-target");
	};

	function createController(getTargets, getActive) {
		const st = { scale: 1, tx: 0, ty: 0 };
		const apply = () => {
			for (const t of getTargets()) {
				t.style.transformOrigin = "center center";
				t.style.transform = `translate(${st.tx}px,${st.ty}px) scale(${st.scale})`;
			}
		};
		const reset = () => {
			st.scale = 1;
			st.tx = 0;
			st.ty = 0;
			apply();
		};
		const zoom = (f, ox, oy) => {
			const prev = st.scale;
			const next = clamp(prev * f);
			if (next === prev) return;
			if (typeof ox === "number" && typeof oy === "number") {
				const r = getActive().getBoundingClientRect();
				const ratio = next / prev;
				st.tx -= (ox - (r.left + r.width / 2)) * (ratio - 1);
				st.ty -= (oy - (r.top + r.height / 2)) * (ratio - 1);
			}
			st.scale = next;
			apply();
		};
		return { st, apply, reset, zoom };
	}

	function buildControls(className, buttons) {
		const bar = document.createElement("div");
		bar.className = className;
		for (const [label, title, action] of buttons) {
			const btn = document.createElement("button");
			btn.type = "button";
			btn.className = "diagram-ctrl-btn";
			btn.textContent = label;
			btn.title = title;
			btn.addEventListener("click", (e) => {
				e.preventDefault();
				e.stopPropagation();
				action();
			});
			bar.appendChild(btn);
		}
		return bar;
	}

	function bindDrag(el, ctrl, opts) {
		let dragging = false;
		let sx = 0;
		let sy = 0;
		let stx = 0;
		let sty = 0;
		el.addEventListener("pointerdown", (e) => {
			if (e.target.closest(opts.ignoreSelector)) return;
			if (opts.noTouch && e.pointerType === "touch") return;
			if (!opts.noTouch && e.pointerType === "touch" && e.isPrimary === false)
				return;
			if (e.pointerType !== "touch" && e.button !== 0) return;
			dragging = true;
			sx = e.clientX;
			sy = e.clientY;
			stx = ctrl.st.tx;
			sty = ctrl.st.ty;
			el.setPointerCapture?.(e.pointerId);
			if (opts.cursor) el.style.cursor = "grabbing";
		});
		el.addEventListener("pointermove", (e) => {
			if (!dragging) return;
			ctrl.st.tx = stx + (e.clientX - sx);
			ctrl.st.ty = sty + (e.clientY - sy);
			ctrl.apply();
		});
		const end = (e) => {
			if (!dragging) return;
			dragging = false;
			el.releasePointerCapture?.(e.pointerId);
			if (opts.cursor) el.style.cursor = "";
		};
		el.addEventListener("pointerup", end);
		el.addEventListener("pointercancel", end);
	}

	function initInteraction(container) {
		if (container.dataset.pzInit === "true") return;
		container.dataset.pzInit = "true";
		let targets = Array.from(
			container.querySelectorAll(
				".mermaid-svg-light svg, .mermaid-svg-dark svg",
			),
		);
		if (!targets.length) {
			const single = container.querySelector(
				"svg, img, .diagram-panzoom-target",
			);
			if (single) targets = [single];
		}
		if (!targets.length) return;

		const ctrl = createController(
			() => targets,
			() => selectTarget(container) || targets[0],
		);
		container.appendChild(
			buildControls("diagram-controls", [
				["+", "放大", () => ctrl.zoom(STEP)],
				["−", "缩小", () => ctrl.zoom(1 / STEP)],
				["↺", "重置", ctrl.reset],
				["⛶", "全屏", () => openFullscreen(container)],
			]),
		);
		bindDrag(container, ctrl, {
			ignoreSelector: ".diagram-controls",
			noTouch: true,
			cursor: true,
		});
		container.addEventListener("dblclick", (e) => {
			if (e.target.closest(".diagram-controls")) return;
			if (ctrl.st.scale !== 1) ctrl.reset();
			else ctrl.zoom(STEP * STEP, e.clientX, e.clientY);
		});
		ctrl.apply();
	}

	function openFullscreen(container) {
		const target = selectTarget(container);
		if (!target) return;
		const overlay = document.createElement("div");
		overlay.className = "diagram-fullscreen-overlay";
		const content = document.createElement("div");
		content.className = "diagram-fs-content";
		const clone = target.cloneNode(true);
		clone.style.transform = "";
		content.appendChild(clone);

		const ctrl = createController(
			() => [clone],
			() => clone,
		);
		const onKey = (e) => {
			if (e.key === "Escape") close();
		};
		const close = () => {
			document.removeEventListener("keydown", onKey);
			overlay.remove();
			closers.delete(close);
		};
		const controls = buildControls("diagram-fs-controls", [
			["+", "放大", () => ctrl.zoom(STEP)],
			["−", "缩小", () => ctrl.zoom(1 / STEP)],
			["↺", "重置", ctrl.reset],
			["✕", "关闭", close],
		]);
		content.addEventListener(
			"wheel",
			(e) => {
				e.preventDefault();
				ctrl.zoom(e.deltaY < 0 ? STEP : 1 / STEP, e.clientX, e.clientY);
			},
			{ passive: false },
		);
		bindDrag(content, ctrl, {
			ignoreSelector: ".diagram-fs-controls",
			noTouch: false,
			cursor: false,
		});

		let pDist = 0;
		let pScale = 1;
		let pTx = 0;
		let pTy = 0;
		let pCx = 0;
		let pCy = 0;
		content.addEventListener(
			"touchstart",
			(e) => {
				if (e.touches.length !== 2) return;
				e.preventDefault();
				const [a, b] = e.touches;
				pDist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
				pScale = ctrl.st.scale;
				pTx = ctrl.st.tx;
				pTy = ctrl.st.ty;
				pCx = (a.clientX + b.clientX) / 2;
				pCy = (a.clientY + b.clientY) / 2;
			},
			{ passive: false },
		);
		content.addEventListener(
			"touchmove",
			(e) => {
				if (e.touches.length !== 2 || pDist <= 0) return;
				e.preventDefault();
				const [a, b] = e.touches;
				const next = clamp(
					pScale *
						(Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY) / pDist),
				);
				const ratio = next / pScale;
				ctrl.st.scale = next;
				ctrl.st.tx = pCx - ratio * (pCx - pTx);
				ctrl.st.ty = pCy - ratio * (pCy - pTy);
				ctrl.apply();
			},
			{ passive: false },
		);

		overlay.addEventListener("click", (e) => {
			if (e.target === overlay) close();
		});
		overlay.append(content, controls);
		document.body.appendChild(overlay);
		closers.add(close);
		document.addEventListener("keydown", onKey);
	}

	const closeAll = () => {
		for (const close of Array.from(closers)) close();
	};
	const initAll = () => {
		document.querySelectorAll(".diagram-container").forEach(initInteraction);
	};

	window._diagramPanZoomReinit = (container) => {
		container.querySelector(".diagram-controls")?.remove();
		container.dataset.pzInit = "false";
		initInteraction(container);
	};

	document.addEventListener("astro:before-preparation", closeAll);
	document.addEventListener("astro:page-load", () => {
		closeAll();
		initAll();
	});
	if (document.readyState === "loading")
		document.addEventListener("DOMContentLoaded", initAll, { once: true });
	else initAll();
})();
