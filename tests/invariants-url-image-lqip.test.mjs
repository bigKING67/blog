import "./lib/ts-alias-loader.mjs";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { performance } from "node:perf_hooks";
import { forAll, gen } from "./lib/pbt.mjs";

const urlUtils = await import("../src/utils/url-utils.ts");
const navUtils = await import("../src/utils/navigation-utils.ts");
const imageUtils = await import("../src/utils/image-utils.ts");
const lqipUtils = await import("../src/utils/lqip-utils.ts");
const fontHelper = await import("../src/utils/fontHelper.ts");

describe("URL & navigation invariants", () => {
	it("pathsEqual is a true equivalence relation unified across url-utils and navigation-utils (CE#9)", () => {
		forAll(
			gen.tuple(gen.pathname(), gen.pathname(), gen.pathname()),
			([a, b, c]) => {
				// Reflexive
				assert.equal(urlUtils.pathsEqual(a, a), true);
				assert.equal(navUtils.pathsEqual(a, a), true);
				// Unified between modules
				assert.equal(urlUtils.pathsEqual(a, b), navUtils.pathsEqual(a, b));
				// Symmetric
				assert.equal(urlUtils.pathsEqual(a, b), urlUtils.pathsEqual(b, a));
				// Transitive
				if (urlUtils.pathsEqual(a, b) && urlUtils.pathsEqual(b, c)) {
					assert.equal(urlUtils.pathsEqual(a, c), true);
				}
				// Query & hash invariance
				const clean = a.split(/[?#]/)[0];
				assert.equal(urlUtils.pathsEqual(a, `${clean}?foo=bar#baz`), true);
				// Case insensitivity & slash normalization
				assert.equal(urlUtils.pathsEqual(a, `///${clean.toUpperCase()}///`), true);
			},
			{ trials: 300, seed: 0x1001 },
		);
	});

	it("joinUrl preserves protocol-relative URLs and never collapses schemes or emits double slashes (CE#8)", () => {
		forAll(
			gen.tuple(gen.hostname(), gen.array(gen.string({ min: 0, max: 10, alphabet: "abc012-_/" }), { min: 1, max: 4 })),
			([host, segs]) => {
				const protoRel = urlUtils.joinUrl(`//${host}`, ...segs);
				assert.ok(protoRel.startsWith(`//${host}`), `Expected protocol-relative prefix, got ${protoRel}`);
				assert.ok(!protoRel.slice(2).includes("//"), `Double slash in path: ${protoRel}`);

				const httpsUrl = urlUtils.joinUrl(`https://${host}`, ...segs);
				assert.ok(httpsUrl.startsWith(`https://${host}`));
				assert.ok(!httpsUrl.slice("https://".length).includes("//"));

				const rel = urlUtils.joinUrl("/", ...segs);
				assert.ok(rel.startsWith("/"));
				assert.ok(!rel.includes("//"));
			},
			{ trials: 250, seed: 0x1002 },
		);
	});

	it("removeFileExtension strips .md/.mdx/.markdown case-insensitively and is idempotent", () => {
		forAll(
			gen.tuple(
				gen.string({ min: 1, max: 20, alphabet: "abcDEF012-_/." }),
				gen.oneOf(["", ".md", ".MD", ".mdx", ".MDX", ".markdown", ".Markdown"]),
			),
			([stem, ext]) => {
				const stripped = urlUtils.removeFileExtension(`${stem}${ext}`);
				assert.ok(!/\.(md|mdx|markdown)$/i.test(stripped));
				assert.equal(urlUtils.removeFileExtension(stripped), stripped);
			},
			{ trials: 250, seed: 0x1003 },
		);
	});

	it("getTagUrl & getCategoryUrl round-trip arbitrary Unicode/special strings via URLSearchParams (commit fcee670)", () => {
		forAll(
			gen.unicodeString({ min: 1, max: 8 }),
			(raw) => {
				const trimmed = raw.trim();
				const tagUrl = new URL(urlUtils.getTagUrl(raw), "https://example.com");
				assert.equal(tagUrl.pathname, "/archive/");
				assert.equal(tagUrl.searchParams.get("tag"), trimmed);

				const catUrl = new URL(urlUtils.getCategoryUrl(raw), "https://example.com");
				assert.equal(catUrl.pathname, "/archive/");
				if (!trimmed || trimmed.toLowerCase() === "uncategorized") {
					assert.equal(catUrl.searchParams.get("uncategorized"), "true");
				} else {
					assert.equal(catUrl.searchParams.get("category"), trimmed);
				}
			},
			{ trials: 250, seed: 0x1004 },
		);
	});
});

describe("Image no-referrer glob matching invariants (CE#1, commit ef80164 #337, commit 026cb61)", () => {
	it("matchHostnameGlob never throws, ignores regex metacharacters, and agrees with exact match without '*'", () => {
		forAll(
			gen.tuple(gen.hostname(), gen.globPattern()),
			([host, pattern]) => {
				const res = imageUtils.matchHostnameGlob(pattern, host);
				assert.equal(typeof res, "boolean");
				// Case insensitivity
				assert.equal(
					imageUtils.matchHostnameGlob(pattern.toLowerCase(), host.toUpperCase()),
					imageUtils.matchHostnameGlob(pattern.toUpperCase(), host.toLowerCase()),
				);
				// Exact match without wildcards (metacharacters treated literally)
				if (!pattern.includes("*")) {
					assert.equal(res, host.toLowerCase() === pattern.toLowerCase());
				}
				// Collapsing consecutive '*' is equivalent
				const collapsed = pattern.replace(/\*+/g, "*");
				assert.equal(res, imageUtils.matchHostnameGlob(collapsed, host));
			},
			{ trials: 400, seed: 0x1005 },
		);
	});

	it("matchHostnameGlob rejects regex injection payloads (commit ef80164 #337)", () => {
		// '.' must NOT match arbitrary characters
		assert.equal(imageUtils.matchHostnameGlob("*.hdslb.com", "evilXhdslbXcom"), false);
		assert.equal(imageUtils.matchHostnameGlob("*.hdslb.com", "i0.hdslb.com"), true);
		// Regex alternation / groups / quantifiers must be literal
		assert.equal(imageUtils.matchHostnameGlob("(a|evil.com)", "evil.com"), false);
		assert.equal(imageUtils.matchHostnameGlob("a+.com", "aaa.com"), false);
		assert.equal(imageUtils.matchHostnameGlob("[a-z].com", "a.com"), false);
	});

	it("matchHostnameGlob is immune to catastrophic backtracking (linear-time O(N+M) guarantee)", () => {
		const evilPattern = `${"*a".repeat(25)}*b`;
		const evilHost = "a".repeat(80);
		const t0 = performance.now();
		const matched = imageUtils.matchHostnameGlob(evilPattern, evilHost);
		const dt = performance.now() - t0;
		assert.equal(matched, false);
		assert.ok(dt < 20, `Expected <20ms linear-time match, took ${dt.toFixed(2)}ms`);
	});

	it("matchesNoReferrerDomain handles case-insensitive schemes and rejects non-HTTP URLs (commit 026cb61)", () => {
		const domains = ["*.hdslb.com", "i0.hdslb.com", "*.sinaimg.cn"];
		forAll(
			gen.oneOf(["http://", "https://", "HTTP://", "HTTPS://", "HtTpS://"]),
			(scheme) => {
				assert.equal(imageUtils.matchesNoReferrerDomain(`${scheme}i0.hdslb.com/bfs/archive/x.jpg`, domains), true);
				assert.equal(imageUtils.matchesNoReferrerDomain(`${scheme}wx1.sinaimg.cn/img.jpg`, domains), true);
				assert.equal(imageUtils.matchesNoReferrerDomain(`${scheme}whois67.52671314.xyz/img.jpg`, domains), false);
			},
			{ trials: 50, seed: 0x1006 },
		);
		assert.equal(imageUtils.matchesNoReferrerDomain("javascript:alert(1)", ["*"]), false);
		assert.equal(imageUtils.matchesNoReferrerDomain("data:image/png;base64,abc", ["*"]), false);
		assert.equal(imageUtils.matchesNoReferrerDomain("/assets/local.jpg", ["*"]), false);
	});
});

describe("LQIP CSS safety & fontHelper path traversal invariants (CE#10, CE#13)", () => {
	it("lqip-utils decodeLqipCompact rejects CSS injection and only accepts strict 18-hex hashes (CE#10)", () => {
		// Direct counterexample: 18-char non-hex string that previously passed .length === 18
		forAll(
			gen.string({ min: 18, max: 18 }),
			(payload) => {
				const isValidHex18 = /^[0-9a-f]{18}$/i.test(payload);
				const css = lqipUtils.decodeLqipCompact(payload);
				if (!isValidHex18) {
					assert.equal(css, undefined);
				} else {
					assert.ok(typeof css === "string" && css.startsWith("linear-gradient("));
					assert.ok(!/[;{}<>]/.test(css));
				}
			},
			{ trials: 300, seed: 0x1007 },
		);
		// Explicit valid hex-18 check
		forAll(
			gen.hex(18),
			(hex) => {
				const css = lqipUtils.decodeLqipCompact(hex);
				assert.ok(typeof css === "string" && css.startsWith("linear-gradient("));
			},
			{ trials: 100, seed: 0x1008 },
		);
	});

	it("fontHelper toPublicPath rejects path traversal and normalizes ./public/ prefixes (CE#13)", () => {
		const badPaths = [
			"./public/../../etc/passwd",
			"public/../secret.txt",
			"/assets/../../etc/hosts",
			"public/fonts/a\0.woff2",
			"../outside.woff2",
		];
		for (const p of badPaths) {
			assert.equal(fontHelper.toPublicPath(p), null);
		}
		forAll(
			gen.array(gen.string({ min: 1, max: 8, alphabet: "abcdef0123-_" }), { min: 1, max: 4 }),
			(segs) => {
				const rel = segs.join("/");
				const a = fontHelper.toPublicPath(`./public/${rel}`);
				const b = fontHelper.toPublicPath(`public/${rel}`);
				const c = fontHelper.toPublicPath(`/${rel}`);
				assert.equal(a, `/${rel}`);
				assert.equal(b, `/${rel}`);
				assert.equal(c, `/${rel}`);
				assert.ok(!a.includes(".."));
			},
			{ trials: 200, seed: 0x1009 },
		);
	});
});
