import { readFile } from "node:fs/promises";
import { assertSafeSvgForDom, initMerman, renderSvg } from "@mermanjs/web";
import { h } from "hastscript";
import { visit } from "unist-util-visit";
import {
	DIAGRAM_CONTAINER,
	DIAGRAM_WRAPPER,
	MERMAID_CONTAINER,
	MERMAID_ERROR,
	MERMAID_FALLBACK_CODE,
	MERMAID_SVG_DARK,
	MERMAID_SVG_LIGHT,
	MERMAID_WRAPPER,
} from "./utils/diagramConstants.js";
import { extractText } from "./utils/extractText.js";

let mermanReadyPromise = null;

function ensureMermanReady() {
	if (!mermanReadyPromise) {
		mermanReadyPromise = (async () => {
			const mermanWasmUrl = import.meta.resolve(
				"@mermanjs/web/pkg/merman_wasm_bg.wasm",
			);
			await initMerman({
				wasm: {
					module_or_path: await readFile(new URL(mermanWasmUrl)),
				},
			});
		})();
	}
	return mermanReadyPromise;
}

export function removeSvgMaxWidth(svg) {
	return svg.replace(/(<svg[^>]*style="[^"]*?)max-width:\s*[^;]+;?/, "$1");
}

function buildMermaidSvgs(mermaidCode, themeConfig, diagramIndex) {
	const lightSvg = renderSvg(mermaidCode, {
		host_theme: { preset: themeConfig.lightTheme },
		svg: { diagram_id: `mermaid-${diagramIndex}-light`, pipeline: "parity" },
	});
	const darkSvg = renderSvg(mermaidCode, {
		host_theme: { preset: themeConfig.darkTheme },
		svg: { diagram_id: `mermaid-${diagramIndex}-dark`, pipeline: "parity" },
	});
	assertSafeSvgForDom(lightSvg);
	assertSafeSvgForDom(darkSvg);
	return {
		lightSvg: removeSvgMaxWidth(lightSvg),
		darkSvg: removeSvgMaxWidth(darkSvg),
	};
}

export function rehypeMermaid(options = {}) {
	const themeConfig = {
		lightTheme: options.lightTheme || "editor-light",
		darkTheme: options.darkTheme || "editor-dark",
	};

	return async (tree) => {
		const targets = [];
		visit(tree, "element", (node) => {
			if (
				node.tagName === "div" &&
				node.properties?.className?.includes("mermaid-container")
			) {
				targets.push(node);
			}
		});
		if (targets.length === 0) return;

		await ensureMermanReady();

		for (let i = 0; i < targets.length; i++) {
			const node = targets[i];
			const mermaidCode =
				node.properties["data-mermaid-code"] || extractText(node).trim();
			try {
				const { lightSvg, darkSvg } = buildMermaidSvgs(
					mermaidCode,
					themeConfig,
					i,
				);
				node.properties = {
					class: `${DIAGRAM_CONTAINER} ${MERMAID_CONTAINER}`,
				};
				node.children = [
					h("div", { class: `${DIAGRAM_WRAPPER} ${MERMAID_WRAPPER}` }, [
						h("div", { class: MERMAID_SVG_LIGHT }, [
							{ type: "raw", value: lightSvg },
						]),
						h("div", { class: MERMAID_SVG_DARK }, [
							{ type: "raw", value: darkSvg },
						]),
					]),
				];
			} catch (e) {
				console.error(
					"[rehype-mermaid] 渲染失败:",
					e instanceof Error ? e.message : String(e),
				);
				node.properties = {
					class: `${DIAGRAM_CONTAINER} ${MERMAID_CONTAINER}`,
				};
				node.children = [
					h("div", { class: MERMAID_ERROR }, [
						h("p", {}, "Mermaid 图表渲染失败，请检查图表语法是否正确"),
						h("pre", { class: MERMAID_FALLBACK_CODE }, mermaidCode),
					]),
				];
			}
		}
	};
}
