import "./lib/ts-alias-loader.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { forAll, forAllExhaustive, gen } from "./lib/pbt.mjs";

const settingUtils = await import("../src/utils/setting-utils.ts");
const musicPlayer = await import("../src/scripts/music-player.ts");
const buildPlatform = await import("../src/utils/build-platform.ts");
const responsive = await import("../src/utils/responsive-utils.ts");
const { createWalineController } = await import("../src/utils/waline-lifecycle.ts");

const rehypeFigure = (await import("../src/plugins/rehype-figure.mjs")).default;
const rehypeExternalLinks = (await import("../src/plugins/rehype-external-links.mjs")).default;
const rehypeEmailProtection = (await import("../src/plugins/rehype-email-protection.mjs")).default;
const { rehypeDiagramPanZoom: rehypeDiagramPanzoom } = await import("../src/plugins/rehype-diagram-panzoom.mjs");
const { removeSvgMaxWidth } = await import("../src/plugins/rehype-mermaid.mjs");

describe("Runtime settings & music player invariants (CE#16, CE#17, commits 78b1487 & 1c5c118)", () => {
	it("clampHue, clampRange, normalizeTheme, normalizeWallpaperMode reject NaN/Infinity/garbage (CE#17)", () => {
		forAll(
			gen.float(-1e5, 1e5, { specials: true }),
			(v) => {
				const h = settingUtils.clampHue(v);
				assert.ok(Number.isInteger(h) && h >= 0 && h <= 360, `Invalid hue ${h} from ${v}`);

				const r = settingUtils.clampRange(v, 0.1, 0.9, 0.6);
				assert.ok(Number.isFinite(r) && r >= 0.1 && r <= 0.9, `Invalid range ${r} from ${v}`);
			},
			{ trials: 300, seed: 0x3001 },
		);
		forAll(
			gen.unicodeString({ min: 0, max: 4 }),
			(raw) => {
				assert.ok(["light", "dark", "system"].includes(settingUtils.normalizeTheme(raw, "system")));
				assert.ok(["banner", "fullscreen", "overlay", "none"].includes(settingUtils.normalizeWallpaperMode(raw, "banner")));
			},
			{ trials: 200, seed: 0x3002 },
		);
	});

	it("Music track navigation never produces NaN/out-of-bounds and handles empty playlists (CE#16)", () => {
		forAll(
			gen.record({
				current: gen.int(-5, 20),
				length: gen.int(-2, 15),
				mode: gen.oneOf(["list", "one", "shuffle"]),
				manual: gen.bool(),
				rand: gen.float(0, 0.999999, { specials: false }),
			}),
			({ current, length, mode, manual, rand }) => {
				const next = musicPlayer.computeNextTrackIndex(current, length, mode, manual, () => rand);
				const prev = musicPlayer.computePrevTrackIndex(current, length, mode, () => rand);
				if (length <= 0) {
					assert.equal(next, -1);
					assert.equal(prev, -1);
				} else {
					assert.ok(Number.isInteger(next) && next >= 0 && next < length, `Bad next=${next} for len=${length}`);
					assert.ok(Number.isInteger(prev) && prev >= 0 && prev < length, `Bad prev=${prev} for len=${length}`);
					if (mode === "shuffle" && length > 1 && current >= 0 && current < length) {
						assert.notEqual(next, current);
						assert.notEqual(prev, current);
					}
				}
			},
			{ trials: 400, seed: 0x3003 },
		);
		forAll(
			gen.float(-1000, 1e6, { specials: true }),
			(sec) => {
				const t = musicPlayer.formatMusicTime(sec);
				assert.match(t, /^\d+:[0-5]\d$/);
				assert.ok(!t.includes("NaN"));
			},
			{ trials: 250, seed: 0x3004 },
		);
		// Commit 78b1487 (no autoplay) & 1c5c118 + CE#16 (bounded retry on track error)
		const src = readFileSync("src/scripts/music-player.ts", "utf8");
		assert.match(src, /audio\.preload\s*=\s*"none"/);
		assert.match(src, /audio\.pause\(\)/);
		assert.match(src, /consecutiveErrors/);
	});
});

describe("EXHAUSTIVE PROOFS: build-platform precedence (d0ff37c) & responsive grid columns (CE#28)", () => {
	it("EXHAUSTIVE PROOF (64/64 states): detectBuildPlatform obeys total priority lattice (commit d0ff37c)", () => {
		const domain = [];
		for (const hasOverride of [false, true]) {
			for (const hasCiName of [false, true]) {
				for (const hasEdgeOne of [false, true]) {
					for (const hasEsa of [false, true]) {
						for (const isCI of [false, true]) {
							for (const isDev of [false, true]) {
								domain.push({ hasOverride, hasCiName, hasEdgeOne, hasEsa, isCI, isDev });
							}
						}
					}
				}
			}
		}
		const { checked } = forAllExhaustive(domain, ({ hasOverride, hasCiName, hasEdgeOne, hasEsa, isCI, isDev }) => {
			const env = {};
			if (hasOverride) env.FIREFLY_BUILD_PLATFORM = "  Custom Cloud  ";
			if (hasEdgeOne) env.EDGEONE_PROJECT_ID = "proj-1";
			if (hasEsa) env.er_address = "https://build-script.esa.ialicdn.com/run";
			const actual = buildPlatform.detectBuildPlatform({
				env,
				isCI,
				ciName: hasCiName ? "Cloudflare Pages" : null,
				isDev,
				unknownBuildPlatform: "Mystery CI",
			});
			const expected = hasOverride
				? "Custom Cloud"
				: hasCiName
					? "Cloudflare Pages"
					: hasEdgeOne
						? "EdgeOne Pages"
						: hasEsa
							? "ESA Pages"
							: isCI
								? "Mystery CI"
								: isDev
									? "Local Dev"
									: "Local";
			assert.equal(actual, expected);
		});
		assert.equal(checked, 64);
	});

	it("EXHAUSTIVE PROOF (48/48 states): responsive grid tracks match left/main/right col-start at md and xl (CE#28)", () => {
		const domain = [];
		for (const enable of [false, true]) {
			for (const position of ["left", "right", "both"]) {
				for (const tabletSidebar of ["left", "right"]) {
					for (const leftEnabled of [false, true]) {
						for (const rightEnabled of [false, true]) {
							domain.push({ enable, position, tabletSidebar, leftEnabled, rightEnabled });
						}
					}
				}
			}
		}

		function countTracks(gridCols, bp) {
			const re = new RegExp(`${bp}:grid-cols-\\[([^\\]]+)\\]`);
			const m = gridCols.match(re);
			if (m) return m[1].split("_").length;
			if (bp === "xl") return countTracks(gridCols, "md");
			return 1;
		}
		function getColStart(cls, bp) {
			const m = cls.match(new RegExp(`${bp}:col-start-(\\d+)`));
			if (m) return Number(m[1]);
			if (bp === "xl") return getColStart(cls, "md");
			return 1;
		}
		function isVisible(cls, bp) {
			if (cls.includes(`${bp}:block`)) return true;
			if (bp === "xl" && cls.includes("md:block")) return true;
			return false;
		}

		const { checked } = forAllExhaustive(domain, ({ enable, position, tabletSidebar, leftEnabled, rightEnabled }) => {
			const cfg = {
				isBothSidebars: enable && position === "both",
				hasLeftComponents: enable && position !== "right" && leftEnabled,
				hasRightComponents: enable && position !== "left" && rightEnabled,
				mobileShowSidebar: false,
				tabletShowSidebar: enable,
				desktopShowSidebar: enable,
				position,
				tabletSidebar,
			};
			const { gridCols } = responsive.generateGridClasses(cfg);
			const leftCls = responsive.generateSidebarClasses(cfg);
			const rightCls = responsive.generateRightSidebarClasses(cfg);
			const mainCls = responsive.generateMainContentClasses(cfg);

			for (const bp of ["md", "xl"]) {
				const tracks = countTracks(gridCols, bp);
				const usedCols = new Set();
				const mainCol = getColStart(mainCls, bp);
				assert.ok(mainCol >= 1 && mainCol <= tracks, `[${bp}] main col ${mainCol} > tracks ${tracks}`);
				usedCols.add(mainCol);

				if (cfg.hasLeftComponents && isVisible(leftCls, bp)) {
					const c = getColStart(leftCls, bp);
					assert.ok(c >= 1 && c <= tracks, `[${bp}] left col ${c} > tracks ${tracks}`);
					assert.ok(!usedCols.has(c), `[${bp}] left col ${c} collides with main`);
					usedCols.add(c);
				}
				if (cfg.hasRightComponents && isVisible(rightCls, bp)) {
					const c = getColStart(rightCls, bp);
					assert.ok(c >= 1 && c <= tracks, `[${bp}] right col ${c} > tracks ${tracks}`);
					assert.ok(!usedCols.has(c), `[${bp}] right col ${c} collides`);
					usedCols.add(c);
				}
				// Every declared track must be occupied when sidebars are present
				assert.equal(usedCols.size, tracks, `[${bp}] tracks=${tracks} but occupied=${usedCols.size} for ${JSON.stringify(cfg)}`);
			}
		});
		assert.equal(checked, 48);
	});
});

describe("Rehype markdown pipeline invariants (CE#18, CE#19, CE#20, CE#21, commit 957ca0b)", () => {
	it("rehype-figure is idempotent and applies no-referrer policy via single source (CE#21)", () => {
		const plugin = rehypeFigure();
		forAll(
			gen.record({
				alt: gen.unicodeString({ min: 0, max: 5 }),
				src: gen.oneOf(["https://i0.hdslb.com/a.jpg", "https://whois67.52671314.xyz/b.png", "/local.webp"]),
			}),
			({ alt, src }) => {
				const makeTree = () => ({
					type: "root",
					children: [
						{
							type: "element",
							tagName: "p",
							properties: {},
							children: [{ type: "element", tagName: "img", properties: { src, alt }, children: [] }],
						},
					],
				});
				const tree = makeTree();
				plugin(tree);
				const afterFirst = JSON.stringify(tree);
				// Running a second time must be a no-op (idempotent, never double-wraps <figure>)
				plugin(tree);
				assert.equal(JSON.stringify(tree), afterFirst);

				const expectsNoRef = src.includes("hdslb.com");
				assert.equal(afterFirst.includes('"referrerPolicy":"no-referrer"'), expectsNoRef);
				if (alt.trim()) {
					assert.equal((afterFirst.match(/"tagName":"figure"/g) || []).length, 1);
				}
			},
			{ trials: 150, seed: 0x3005 },
		);
	});

	it("rehype-external-links handles case-insensitive HTTP(S) and excludes same-host URLs (CE#20)", () => {
		const plugin = rehypeExternalLinks({ siteUrl: "https://whois67.52671314.xyz" });
		forAll(
			gen.tuple(
				gen.oneOf(["http://", "https://", "HTTP://", "HTTPS://"]),
				gen.oneOf(["whois67.52671314.xyz", "WHOIS67.52671314.XYZ", "github.com", "example.org"]),
			),
			([scheme, host]) => {
				const tree = {
					type: "root",
					children: [{ type: "element", tagName: "a", properties: { href: `${scheme}${host}/path` }, children: [] }],
				};
				plugin(tree);
				const a = tree.children[0];
				const isSameHost = host.toLowerCase() === "whois67.52671314.xyz";
				if (isSameHost) {
					assert.equal(a.properties.target, undefined);
				} else {
					assert.equal(a.properties.target, "_blank");
					const rel = Array.isArray(a.properties.rel) ? a.properties.rel : String(a.properties.rel).split(" ");
					assert.ok(rel.includes("noopener") && rel.includes("noreferrer"));
				}
			},
			{ trials: 120, seed: 0x3006 },
		);
	});

	it("rehype-email-protection round-trips arbitrary UTF-8 emails losslessly for base64 & rot13 (CE#19)", () => {
		for (const method of ["base64", "rot13"]) {
			const plugin = rehypeEmailProtection({ method });
			forAll(
				gen.tuple(gen.oneOf(["mailto:", "MAILTO:", "MailTo:"]), gen.unicodeString({ min: 1, max: 6 })),
				([prefix, local]) => {
					const email = `${local}@example.com`;
					const tree = {
						type: "root",
						children: [{ type: "element", tagName: "a", properties: { href: `${prefix}${email}` }, children: [] }],
					};
					plugin(tree);
					const a = tree.children[0];
					assert.equal(a.properties.href, "#");
					const encoded = a.properties.dataEncodedEmail ?? a.properties["data-encoded-email"];
					assert.equal(typeof encoded, "string");
					let decoded;
					if (method === "base64") {
						decoded = Buffer.from(encoded, "base64").toString("utf8");
					} else {
						decoded = encoded.replace(/[a-zA-Z]/g, (c) => {
							const s = c <= "Z" ? 65 : 97;
							return String.fromCharCode(((c.charCodeAt(0) - s + 13) % 26) + s);
						});
					}
					assert.equal(decoded, email);
				},
				{ trials: 120, seed: 0x3007 },
			);
		}
	});

	it("rehype-diagram-panzoom injects 0 scripts when no diagram exists and 1 script when diagrams exist (CE#18)", () => {
		const plugin = rehypeDiagramPanzoom();
		const plainTree = {
			type: "root",
			children: [{ type: "element", tagName: "p", properties: {}, children: [] }],
		};
		plugin(plainTree);
		assert.equal(plainTree.children.length, 1);

		const diagTree = {
			type: "root",
			children: [
				{ type: "element", tagName: "div", properties: { className: ["diagram-container"] }, children: [] },
				{ type: "element", tagName: "div", properties: { className: ["diagram-container"] }, children: [] },
			],
		};
		plugin(diagTree);
		assert.equal(diagTree.children.length, 3);
		assert.equal(diagTree.children[2].tagName, "script");
	});

	it("rehype-mermaid removeSvgMaxWidth strips max-width while preserving other styles (commit 957ca0b)", () => {
		const input = '<svg style="max-width: 600px; background: transparent; height: auto;">';
		const out = removeSvgMaxWidth(input);
		assert.ok(!/max-width/i.test(out));
		assert.ok(out.includes("background: transparent"));
		assert.ok(out.includes("height: auto"));
	});
});

describe("Waline Swup async mount/unmount race invariants (CE#37)", () => {
	it("never calls init on a detached/stale element and keeps at most 1 live instance across arbitrary async interleavings", async () => {
		const rngSteps = [];
		forAll(
			gen.array(gen.oneOf(["mount", "unmount", "detach", "resolve_oldest", "resolve_newest", "reject_oldest"]), {
				min: 4,
				max: 24,
			}),
			(ops) => {
				rngSteps.push(ops);
			},
			{ trials: 200, seed: 0x3737 },
		);

		for (const ops of rngSteps) {
			let currentEl = null;
			let liveInstances = 0;
			let maxLiveInstances = 0;
			let detachedInitCalls = 0;
			let reportedErrors = 0;
			let cssInjections = 0;
			const pendingResolvers = [];

			const ctrl = createWalineController({
				getMountEl: () => currentEl,
				getSearch: () => "",
				ensureStylesheet: () => {
					cssInjections += 1;
				},
				loadModule: () =>
					new Promise((resolve, reject) => {
						pendingResolvers.push({ resolve, reject });
					}),
				onError: () => {
					reportedErrors += 1;
				},
			});

			const fakeMod = {
				init: () => {
					if (!currentEl || !currentEl.isConnected) {
						detachedInitCalls += 1;
						throw new Error("Option 'el' do not match any domElement!");
					}
					liveInstances += 1;
					maxLiveInstances = Math.max(maxLiveInstances, liveInstances);
					let destroyed = false;
					return {
						destroy: () => {
							if (!destroyed) {
								destroyed = true;
								liveInstances -= 1;
							}
						},
					};
				},
			};

			const pendingMounts = [];
			for (const op of ops) {
				if (op === "mount") {
					if (currentEl) currentEl.isConnected = false;
					currentEl = { isConnected: true, dataset: { walineConfig: JSON.stringify({ el: "#waline", path: "/p/" }) } };
					pendingMounts.push(ctrl.mount());
				} else if (op === "unmount") {
					if (currentEl) currentEl.isConnected = false;
					currentEl = null;
					ctrl.unmount();
				} else if (op === "detach") {
					if (currentEl) currentEl.isConnected = false;
				} else if (op === "resolve_oldest" && pendingResolvers.length > 0) {
					pendingResolvers.shift().resolve(fakeMod);
					await Promise.resolve();
					await Promise.resolve();
				} else if (op === "resolve_newest" && pendingResolvers.length > 0) {
					pendingResolvers.pop().resolve(fakeMod);
					await Promise.resolve();
					await Promise.resolve();
				} else if (op === "reject_oldest" && pendingResolvers.length > 0) {
					pendingResolvers.shift().reject(new Error("network timeout"));
					await Promise.resolve();
					await Promise.resolve();
				}
				assert.ok(liveInstances >= 0 && liveInstances <= 1, `Live instances invariant violated: ${liveInstances}`);
				assert.equal(detachedInitCalls, 0, "init() must never be called when #waline is detached");
			}

			// Final unmount must leave zero live instances even after all remaining promises settle
			if (currentEl) currentEl.isConnected = false;
			currentEl = null;
			ctrl.unmount();
			while (pendingResolvers.length > 0) {
				pendingResolvers.shift().resolve(fakeMod);
			}
			await Promise.all(pendingMounts);

			assert.equal(detachedInitCalls, 0);
			assert.equal(liveInstances, 0);
			assert.ok(maxLiveInstances <= 1);
			assert.equal(ctrl.hasActiveInstance(), false);
			assert.ok(reportedErrors >= 0 && cssInjections >= 0);
		}
	});
});
