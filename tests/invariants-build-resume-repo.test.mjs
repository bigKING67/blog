import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";
import { describe, it } from "node:test";
import { forAll, gen } from "./lib/pbt.mjs";

import { filePathToKey } from "../scripts/generate-lqips.mjs";
import {
	assertSeparateDirectories,
	embedResume,
	hasRootAbsoluteResumeUrls,
} from "../scripts/embed-resume.mjs";
import {
	EXPECTED_REPOSITORY,
	EXPECTED_SCHEMA,
	npmEnvironment,
	validateResumeLock,
} from "../scripts/build-pages.mjs";

const ROOT = resolve(process.cwd());

describe("Build script & cross-repo résumé contract invariants (CE#10, CE#23, commits 88d3000, 2e2e16c, 44b4576)", () => {
	it("generate-lqips filePathToKey enforces strict directory boundaries (CE#10)", () => {
		assert.equal(filePathToKey("public/assets/images/foo.png"), "public:assets/images/foo.png");
		assert.equal(filePathToKey("src/assets/images/bar.jpg"), "src:assets/images/bar.jpg");
		// Prefix collision regression: public_extra must NOT be stripped as public/
		assert.equal(filePathToKey("public_extra/foo.png"), "src:public_extra/foo.png");
		assert.equal(filePathToKey("src_other/assets/foo.png"), "src:src_other/assets/foo.png");

		forAll(
			gen.array(gen.string({ min: 1, max: 8, alphabet: "abc012-_" }), { min: 1, max: 4 }),
			(segs) => {
				const sub = segs.join("/");
				assert.equal(filePathToKey(`public/${sub}.png`), `public:${sub}.png`);
				assert.equal(filePathToKey(`src/assets/${sub}.png`), `src:assets/${sub}.png`);
			},
			{ trials: 150, seed: 0x4001 },
		);
	});

	it("validateResumeLock fails closed on bad schema/repo/SHA and accepts valid 40-char lowercase hex", () => {
		const realLock = JSON.parse(readFileSync(resolve(ROOT, "resume.lock.json"), "utf8"));
		assert.deepEqual(validateResumeLock(realLock), realLock);

		forAll(
			gen.hex(40),
			(sha) => {
				const valid = { schema: EXPECTED_SCHEMA, repository: EXPECTED_REPOSITORY, revision: sha };
				assert.equal(validateResumeLock(valid).revision, sha);
				// Uppercase SHA must fail
				if (/[a-f]/.test(sha)) {
					assert.throws(() => validateResumeLock({ ...valid, revision: sha.toUpperCase() }));
				}
				// Short SHA must fail
				assert.throws(() => validateResumeLock({ ...valid, revision: sha.slice(0, 39) }));
			},
			{ trials: 100, seed: 0x4002 },
		);
		assert.throws(() => validateResumeLock({ schema: "bad", repository: EXPECTED_REPOSITORY, revision: realLock.revision }));
		assert.throws(() => validateResumeLock({ schema: EXPECTED_SCHEMA, repository: "https://evil.test/repo.git", revision: realLock.revision }));
	});

	it("npmEnvironment strips npm_config_manage_package_manager_versions while preserving all other keys (commit 88d3000)", () => {
		forAll(
			gen.record({
				PATH: gen.string({ min: 1, max: 20, alphabet: "abc/:" }),
				NODE_ENV: gen.oneOf(["production", "development"]),
				npm_config_manage_package_manager_versions: gen.oneOf(["true", "false", "1"]),
			}),
			(env) => {
				const sanitized = npmEnvironment(env);
				assert.equal("npm_config_manage_package_manager_versions" in sanitized, false);
				assert.equal(sanitized.PATH, env.PATH);
				assert.equal(sanitized.NODE_ENV, env.NODE_ENV);
				// Pure: input not mutated
				assert.equal("npm_config_manage_package_manager_versions" in env, true);
			},
			{ trials: 100, seed: 0x4003 },
		);
	});

	it("hasRootAbsoluteResumeUrls catches quoted/unquoted/srcset/CSS url root-absolute paths while allowing relative & protocol-relative (CE#23)", () => {
		const unsafeSamples = [
			'<script src="/assets/index.js"></script>',
			"<link href='/style.css'>",
			"<script src=/assets/index.js></script>",
			'<img srcset="./a.png 1x, /assets/b.png 2x">',
			'<div style="background: url(/textures/bg.png)"></div>',
			'<video poster="/poster.jpg"></video>',
		];
		for (const html of unsafeSamples) {
			assert.equal(hasRootAbsoluteResumeUrls(html), true, `Should reject: ${html}`);
		}
		const safeSamples = [
			'<script src="./assets/index.js"></script>',
			'<link href="assets/style.css">',
			'<script src="//cdn.example.com/app.js"></script>',
			'<a href="https://whois67.52671314.xyz/">home</a>',
			'<div style="background: url(./textures/bg.png)"></div>',
		];
		for (const html of safeSamples) {
			assert.equal(hasRootAbsoluteResumeUrls(html), false, `Should allow: ${html}`);
		}
	});

	it("assertSeparateDirectories rejects identical, nested, parent, and trailing-slash overlapping paths (CE#23)", () => {
		assert.throws(() => assertSeparateDirectories("/tmp/a", "/tmp/a"));
		assert.throws(() => assertSeparateDirectories("/tmp/a/", "/tmp/a"));
		assert.throws(() => assertSeparateDirectories("/tmp/a", "/tmp/a/child"));
		assert.throws(() => assertSeparateDirectories("/tmp/a/child", "/tmp/a"));
		assert.doesNotThrow(() => assertSeparateDirectories("/tmp/a", "/tmp/ab"));
		assert.doesNotThrow(() => assertSeparateDirectories("/tmp/resume/dist", "/tmp/blog/dist/resume"));
	});

	it("embedResume fails closed on missing files, root-absolute HTML, dirty checkout, and SHA mismatch", async () => {
		const tmp = await mkdtemp(join(tmpdir(), "whois67-embed-neg-"));
		const prevRev = process.env.RESUME_REVISION;
		const prevClean = process.env.RESUME_REQUIRE_CLEAN;
		try {
			execFileSync("git", ["init", "--quiet"], { cwd: tmp });
			execFileSync("git", ["config", "user.email", "test@example.com"], { cwd: tmp });
			execFileSync("git", ["config", "user.name", "Test"], { cwd: tmp });
			await mkdir(join(tmp, "web/dist/models"), { recursive: true });
			await mkdir(join(tmp, "web/dist/textures"), { recursive: true });
			await writeFile(join(tmp, "web/package.json"), '{"name":"mock"}\n');
			await writeFile(join(tmp, "web/dist/index.html"), '<script src="/bad.js"></script>\n');
			await writeFile(join(tmp, "web/dist/models/me.glb"), "glb");
			await writeFile(join(tmp, "web/dist/textures/env.hdr"), "hdr");
			execFileSync("git", ["add", "."], { cwd: tmp });
			execFileSync("git", ["commit", "--quiet", "-m", "init"], { cwd: tmp });

			// 1. Root-absolute HTML fails closed
			await assert.rejects(() => embedResume({ resumeRoot: tmp }), /root-absolute/i);

			// Fix HTML to relative, commit, test SHA mismatch
			await writeFile(join(tmp, "web/dist/index.html"), '<script src="./ok.js"></script>\n');
			execFileSync("git", ["add", "."], { cwd: tmp });
			execFileSync("git", ["commit", "--quiet", "-m", "relative"], { cwd: tmp });
			process.env.RESUME_REVISION = "0".repeat(40);
			await assert.rejects(() => embedResume({ resumeRoot: tmp }), /mismatch/i);

			// Test dirty checkout fails closed when RESUME_REQUIRE_CLEAN=1
			delete process.env.RESUME_REVISION;
			process.env.RESUME_REQUIRE_CLEAN = "1";
			await writeFile(join(tmp, "untracked.txt"), "dirty");
			await assert.rejects(() => embedResume({ resumeRoot: tmp }), /dirty/i);
		} finally {
			if (prevRev === undefined) delete process.env.RESUME_REVISION;
			else process.env.RESUME_REVISION = prevRev;
			if (prevClean === undefined) delete process.env.RESUME_REQUIRE_CLEAN;
			else process.env.RESUME_REQUIRE_CLEAN = prevClean;
			await rm(tmp, { recursive: true, force: true });
		}
	});
});

describe("Repo-wide static & built dist/ structural invariants", () => {
	it("every Iconify icon referenced in src/ exists in @iconify-json/* and is listed in astro.config.mjs ICON_INCLUDE (CE#32)", () => {
		const req = createRequire(import.meta.url);
		const sets = ["fa7-brands", "fa7-regular", "fa7-solid", "material-symbols", "mdi", "mingcute", "simple-icons", "svg-spinners"];
		const loaded = Object.fromEntries(sets.map((s) => [s, req(`@iconify-json/${s}/icons.json`)]));
		const configSrc = readFileSync(resolve(ROOT, "astro.config.mjs"), "utf8");
		const pat = /(fa7-brands|fa7-regular|fa7-solid|material-symbols|mdi|mingcute|simple-icons|svg-spinners):([a-z0-9-]+)/g;

		const missing = [];
		const invalid = [];
		function walk(dir) {
			for (const entry of readdirSync(dir)) {
				const p = join(dir, entry);
				if (statSync(p).isDirectory()) walk(p);
				else if ([".ts", ".tsx", ".js", ".mjs", ".astro", ".svelte"].includes(extname(entry))) {
					const txt = readFileSync(p, "utf8");
					for (const [, set, name] of txt.matchAll(pat)) {
						const data = loaded[set];
						if (!data.icons?.[name] && !data.aliases?.[name]) invalid.push(`${p}: ${set}:${name}`);
						if (!configSrc.includes(`"${name}"`)) missing.push(`${p}: ${set}:${name}`);
					}
				}
			}
		}
		walk(resolve(ROOT, "src"));
		assert.deepEqual(invalid, [], `Invalid icon names: ${invalid.join(", ")}`);
		assert.deepEqual(missing, [], `Icons missing from astro.config.mjs ICON_INCLUDE: ${missing.join(", ")}`);
	});

	it("regression guards for FloatingTOC (CE#24), pan-zoom (CE#26), SiteStats (CE#15), TypewriterText (ad78dd1), console.error (080b815)", () => {
		const toc = readFileSync(resolve(ROOT, "src/components/controls/FloatingTOC.astro"), "utf8");
		assert.ok(!toc.includes("history.pushState ="), "FloatingTOC must not monkey-patch history.pushState");
		assert.ok(!toc.includes("history.replaceState ="), "FloatingTOC must not monkey-patch history.replaceState");

		const pz = readFileSync(resolve(ROOT, "src/plugins/diagram-panzoom-script.js"), "utf8");
		assert.match(pz, /pDist <= 0/, "Pinch zoom must guard against zero initial finger distance");
		assert.match(pz, /closers/, "closeAll must invoke close() callbacks to clean up keydown listeners");

		const stats = readFileSync(resolve(ROOT, "src/components/widget/SiteStats.astro"), "utf8");
		assert.ok(!stats.includes("Math.abs("), "SiteStats must clamp future dates to 0, not Math.abs");

		const astroCfg = readFileSync(resolve(ROOT, "astro.config.mjs"), "utf8");
		assert.match(astroCfg, /drop:\s*\["debugger"\]/);
		assert.match(astroCfg, /pure:\s*\["console\.log",\s*"console\.debug"\]/);

		// CE#36: Layout.astro must intercept window.swup assignment (not rely solely on @swup/astro firing swup:enable)
		const layoutSrc = readFileSync(resolve(ROOT, "src/layouts/Layout.astro"), "utf8");
		assert.match(layoutSrc, /Object\.defineProperty\(window,\s*"swup"/);
	});

	it("built dist/ satisfies Swup containers, /resume/ target=_blank contract, and zero homepage bloat", () => {
		const indexPath = resolve(ROOT, "dist/index.html");
		if (!existsSync(indexPath)) return;
		const html = readFileSync(indexPath, "utf8");

		// All 6 Swup containers present
		for (const id of [
			"banner-overlay-container",
			"banner-dim-container",
			"swup-container",
			"left-sidebar-dynamic",
			"right-sidebar-dynamic",
			"floating-toc-wrapper",
		]) {
			assert.ok(html.includes(`id="${id}"`), `Missing Swup container #${id} in dist/index.html`);
		}

		// /resume/ contract: Navbar + Profile desktop + Profile mobile all have target="_blank"
		const resumeLinks = html.match(/<a\b[^>]*href="\/resume\/"[^>]*>/g) || [];
		assert.ok(resumeLinks.length >= 3, `Expected >=3 /resume/ links (nav + desktop/mobile profile), found ${resumeLinks.length}`);
		for (const tag of resumeLinks) {
			assert.ok(tag.includes('target="_blank"'), `Missing target="_blank" on /resume/ link: ${tag}`);
		}

		// Performance invariants on homepage
		assert.ok(!html.includes("fancybox.css") && !/href="\/_astro\/fancybox\.[^"]+\.css"/.test(html), "Fancybox CSS must not be eagerly linked on homepage");
		assert.ok(!html.includes("Live2DWidget") && !html.includes("SakuraEffect"), "Dead widgets must not appear in homepage HTML");
		assert.ok(!html.includes("astro-island"), "Homepage must ship zero Svelte/Astro hydrated islands");
		// CE#35: display:none / display:contents elements never fire transitionend -> Swup deadlock
		assert.ok(
			!/class="[^"]*\b(?:hidden|contents)\b[^"]*transition-swup-|class="[^"]*transition-swup-[^"]*\b(?:hidden|contents)\b/.test(html),
			"No hidden/contents element may carry transition-swup-* class (causes Swup transitionend deadlock)",
		);
	});
});
