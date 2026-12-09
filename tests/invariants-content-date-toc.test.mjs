import "./lib/ts-alias-loader.mjs";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { forAll, gen } from "./lib/pbt.mjs";

const contentUtils = await import("../src/utils/content-utils.ts");
const dateUtils = await import("../src/utils/date-utils.ts");
const tocShared = await import("../src/utils/toc-shared.ts");
const dynamicUtils = await import("../src/utils/dynamic-utils.ts");
const schemaUtils = await import("../src/utils/schema-utils.ts");
const weread = await import("../src/utils/weread.ts");
const layoutUtils = await import("../src/utils/layout-utils.ts");

const postGen = gen.record({
	id: gen.string({ min: 1, max: 12, alphabet: "abcdef0123-_" }),
	data: gen.record({
		pinned: gen.bool(),
		published: gen.oneOf([
			new Date("2025-01-01T00:00:00Z"),
			new Date("2025-06-15T12:00:00Z"),
			new Date("2026-08-01T00:00:00Z"),
			new Date("2026-08-01T00:00:00Z"),
		]),
		tags: gen.array(gen.oneOf(["AI", "Astro", "toString", "constructor", "__proto__", "valueOf", " hasOwnProperty ", "技术"]), { min: 0, max: 5 }),
		category: gen.oneOf([null, "", "   ", "AI", "toString", "constructor", "__proto__", "技术"]),
	}),
});

describe("Content ordering, aggregation & scoring invariants (CE#2, CE#3, CE#4)", () => {
	it("comparePosts is a strict weak ordering (irreflexive, antisymmetric, transitive, pinned-first) (CE#2)", () => {
		forAll(
			gen.tuple(postGen, postGen, postGen),
			([a, b, c]) => {
				assert.equal(contentUtils.comparePosts(a, a), 0);
				const ab = Math.sign(contentUtils.comparePosts(a, b));
				const ba = Math.sign(contentUtils.comparePosts(b, a));
				assert.equal(ab, -ba);
				const bc = Math.sign(contentUtils.comparePosts(b, c));
				const ac = Math.sign(contentUtils.comparePosts(a, c));
				if (ab <= 0 && bc <= 0) assert.ok(ac <= 0);
				if (ab < 0 && bc <= 0) assert.ok(ac < 0);
				if (a.data.pinned && !b.data.pinned) assert.ok(contentUtils.comparePosts(a, b) < 0);
			},
			{ trials: 400, seed: 0x2001 },
		);
	});

	it("aggregateTags & aggregateCategories are prototype-pollution immune and conserve counts (CE#3)", () => {
		forAll(
			gen.array(postGen, { min: 0, max: 20 }),
			(posts) => {
				const tags = contentUtils.aggregateTags(posts);
				const expectedTags = posts.reduce((acc, p) => acc + p.data.tags.length, 0);
				const sumTags = tags.reduce((acc, item) => acc + item.count, 0);
				assert.equal(sumTags, expectedTags);
				for (const item of tags) {
					assert.ok(Number.isInteger(item.count) && item.count > 0);
				}

				const cats = contentUtils.aggregateCategories(posts);
				const sumCats = cats.reduce((acc, item) => acc + item.count, 0);
				assert.equal(sumCats, posts.length);
				for (const item of cats) {
					assert.ok(Number.isInteger(item.count) && item.count >= 0);
				}
			},
			{ trials: 250, seed: 0x2002 },
		);
	});

	it("computeFreshnessScore is strictly bounded in [0, 30] and monotonic for all dates including future/NaN (CE#4)", () => {
		forAll(
			gen.tuple(gen.date({ minYear: 1990, maxYear: 2050 }), gen.date({ minYear: 1990, maxYear: 2050 })),
			([d1, now]) => {
				const s = contentUtils.computeFreshnessScore(d1, now.getTime());
				assert.ok(Number.isFinite(s), `Non-finite score: ${s}`);
				assert.ok(s >= 0 && s <= 30, `Score out of [0, 30]: ${s}`);

				// Older date must never outscore newer past date
				const older = new Date(d1.getTime() - 86_400_000 * 10);
				const sOlder = contentUtils.computeFreshnessScore(older, now.getTime());
				if (d1.getTime() <= now.getTime()) {
					assert.ok(sOlder <= s + 1e-12);
				}
			},
			{ trials: 300, seed: 0x2003 },
		);
		assert.equal(contentUtils.computeFreshnessScore(new Date(Number.NaN), Date.now()), 0);
	});

	it("getPostMetrics always produces non-negative words and minutes >= 1", () => {
		forAll(
			gen.unicodeString({ min: 0, max: 30 }),
			(body) => {
				const m = contentUtils.getPostMetrics(body);
				assert.ok(Number.isInteger(m.words) && m.words >= 0);
				assert.ok(Number.isInteger(m.minutes) && m.minutes >= 1);
				assert.equal(typeof m.excerpt, "string");
				const bigger = contentUtils.getPostMetrics(`${body} extra words 测试中文`);
				assert.ok(bigger.words >= m.words);
			},
			{ trials: 200, seed: 0x2004 },
		);
	});
});

describe("Date formatting invariants (CE#11)", () => {
	it("formatDateToYYYYMMDD respects timezone without UTC off-by-one and never throws", () => {
		// Concrete CE#11 regression: 2026-06-15 17:30Z is 2026-06-16 01:30 in Asia/Shanghai
		const lateUtc = new Date("2026-06-15T17:30:00Z");
		assert.equal(dateUtils.formatDateToYYYYMMDD(lateUtc, "Asia/Shanghai"), "2026-06-16");
		assert.equal(dateUtils.formatDateToYYYYMMDD(lateUtc, "UTC"), "2026-06-15");

		forAll(
			gen.tuple(gen.date(), gen.oneOf(["Asia/Shanghai", "UTC", "America/New_York", "Invalid/Zone"])),
			([d, tz]) => {
				const out = dateUtils.formatDateToYYYYMMDD(d, tz);
				assert.match(out, /^\d{4}-\d{2}-\d{2}$/);
			},
			{ trials: 250, seed: 0x2005 },
		);
		assert.equal(dateUtils.formatDateToYYYYMMDD(new Date(Number.NaN)), "");
	});

	it("formatDateTimeToYYYYMMDDHHmm uses h23 so midnight is 00:mm and never 24:mm (CE#11)", () => {
		const midnightShanghai = new Date("2026-06-15T16:05:00Z"); // 00:05 Asia/Shanghai
		const formatted = dateUtils.formatDateTimeToYYYYMMDDHHmm(midnightShanghai, "Asia/Shanghai");
		assert.equal(formatted, "2026-06-16 00:05");

		forAll(
			gen.date(),
			(d) => {
				const s = dateUtils.formatDateTimeToYYYYMMDDHHmm(d, "Asia/Shanghai");
				assert.match(s, /^\d{4}-\d{2}-\d{2} ([01]\d|2[0-3]):[0-5]\d$/);
				assert.ok(!s.includes(" 24:"));
			},
			{ trials: 250, seed: 0x2006 },
		);
	});
});

describe("TOC computation & XSS escaping invariants (CE#6, CE#7)", () => {
	const headingGen = gen.record({
		depth: gen.oneOf([1, 2, 3, 4, 5, 6, 12, Number.NaN, Number.POSITIVE_INFINITY]),
		slug: gen.oneOf(["", "intro", "sec-1", 'x" onclick="alert(1)', "<script>alert(1)</script>"]),
		text: gen.unicodeString({ min: 0, max: 6 }),
	});

	it("computeTocItems respects maxLevel <= 0, high depths > 10, depthLevel in {0,1,2}, and sequential indices (CE#7)", () => {
		forAll(
			gen.tuple(gen.array(headingGen, { min: 0, max: 12 }), gen.int(-2, 5)),
			([headings, maxLevel]) => {
				const items = tocShared.computeTocItems(headings, { maxLevel });
				if (maxLevel <= 0) {
					assert.equal(items.length, 0);
					return;
				}
				let expectedIdx = 1;
				for (const item of items) {
					assert.ok(item.depthLevel === 0 || item.depthLevel === 1 || item.depthLevel === 2);
					assert.ok(item.headingId.length > 0);
					if (item.badgeKind === "index") {
						assert.equal(item.badgeIndex, expectedIdx++);
					}
				}
			},
			{ trials: 300, seed: 0x2007 },
		);
		// Explicit depth > 10 counterexample
		const highDepth = tocShared.computeTocItems([{ depth: 12, slug: "deep", text: "Deep" }], { maxLevel: 3 });
		assert.equal(highDepth.length, 1);
		assert.equal(highDepth[0].depthLevel, 0);
	});

	it("renderTocItemHTML escapes HTML/XSS in text, href, and headingId (CE#6)", () => {
		forAll(
			gen.record({
				headingId: gen.string({ min: 1, max: 16 }),
				text: gen.string({ min: 1, max: 20 }),
			}),
			({ headingId, text }) => {
				const html = tocShared.renderTocItemHTML({
					headingId,
					href: `#${headingId}`,
					depthLevel: 0,
					badgeKind: "index",
					badgeIndex: 1,
					text,
					labelPrimary: true,
				});
				assert.ok(!/<script/i.test(html), `Raw <script> leaked: ${html}`);
				assert.ok(!/onerror=|onclick=/i.test(html.replace(/&quot;|&#39;|&lt;|&gt;/g, "")));
			},
			{ trials: 250, seed: 0x2008 },
		);
		const evil = tocShared.renderTocItemHTML({
			headingId: 'a" onmouseover="alert(1)',
			href: '#a" onmouseover="alert(1)',
			depthLevel: 0,
			badgeKind: "index",
			badgeIndex: 1,
			text: "<img src=x onerror=alert(1)>",
			labelPrimary: true,
		});
		assert.ok(!evil.includes("<img"));
		assert.ok(evil.includes("&lt;img"));
		assert.ok(evil.includes("&quot;"));
	});
});

describe("Dynamic, Schema, WeRead & Layout invariants (CE#12, CE#14, CE#27, CE#29)", () => {
	it("sortDynamics does not mutate input array and induces strict weak order (CE#14)", () => {
		const dynGen = gen.record({
			id: gen.string({ min: 1, max: 8, alphabet: "abc012-_" }),
			data: gen.record({
				pinned: gen.bool(),
				published: gen.oneOf([new Date("2025-01-01Z"), new Date("2026-01-01Z")]),
			}),
		});
		forAll(
			gen.array(dynGen, { min: 0, max: 12 }),
			(entries) => {
				const snapshot = entries.map((e) => e.id);
				const sorted = dynamicUtils.sortDynamics(entries);
				assert.deepEqual(entries.map((e) => e.id), snapshot);
				assert.notEqual(sorted, entries);
				for (let i = 1; i < sorted.length; i++) {
					assert.ok(dynamicUtils.compareDynamics(sorted[i - 1], sorted[i]) <= 0);
				}
			},
			{ trials: 200, seed: 0x2009 },
		);
	});

	it("toAbsoluteUrl is total (never throws) even on malformed inputs like '//' or 'http://[' (CE#12)", () => {
		assert.equal(schemaUtils.toAbsoluteUrl("//", "https://example.com"), null);
		assert.equal(schemaUtils.toAbsoluteUrl("http://[invalid", "https://example.com"), null);
		forAll(
			gen.tuple(gen.string({ min: 0, max: 20 }), gen.oneOf(["https://whois67.52671314.xyz", "not-a-url", ""])),
			([raw, base]) => {
				const out = schemaUtils.toAbsoluteUrl(raw, base);
				assert.ok(out === null || typeof out === "string");
			},
			{ trials: 300, seed: 0x200a },
		);
	});

	it("formatReadDuration never produces NaN or Infinity for any numeric input (CE#27)", () => {
		forAll(
			gen.float(-1e6, 1e8, { specials: true }),
			(secs) => {
				const out = weread.formatReadDuration(secs);
				assert.ok(!out.includes("NaN") && !out.includes("Infinity"), `Bad duration: ${out} for ${secs}`);
			},
			{ trials: 250, seed: 0x200b },
		);
	});

	it("getBannerOffset returns valid CSS height even on Object.prototype keys (CE#29)", () => {
		const valid = new Set(["100vh", "50vh", "0"]);
		for (const protoKey of ["toString", "constructor", "__proto__", "valueOf", "hasOwnProperty"]) {
			assert.equal(layoutUtils.getBannerOffset(protoKey), "50vh");
		}
		forAll(
			gen.unicodeString({ min: 0, max: 5 }),
			(pos) => {
				assert.ok(valid.has(layoutUtils.getBannerOffset(pos)));
			},
			{ trials: 200, seed: 0x200c },
		);
	});
});
