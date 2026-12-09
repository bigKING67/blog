import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIST_DIR = "dist";
const OUTPUT_DIR = path.join(DIST_DIR, "_astro/fonts");

function contentHash(buf) {
	return createHash("sha256").update(buf).digest("hex").slice(0, 16);
}

function fullHash(buf) {
	return createHash("sha256").update(buf).digest("hex");
}

function detectFontFormat(filePath) {
	const ext = path.extname(filePath).toLowerCase();
	if (ext === ".otf") return "opentype";
	if (ext === ".woff2") return "woff2";
	if (ext === ".woff") return "woff";
	return "truetype";
}

function resolveFontPath(src) {
	if (src.startsWith("/")) {
		const stripped = src.replace(/^\/public\//, "/");
		return path.join("public", stripped);
	}
	return path.resolve(src);
}

async function walkFiles(dir, exts) {
	const out = [];
	let entries;
	try {
		entries = await readdir(dir, { withFileTypes: true });
	} catch {
		return out;
	}
	for (const entry of entries) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			out.push(...(await walkFiles(full, exts)));
		} else if (entry.isFile() && exts.has(path.extname(entry.name).toLowerCase())) {
			out.push(full);
		}
	}
	return out;
}

function extractTextFromHtml(html) {
	return html
		.replace(/<script[\s\S]*?<\/script>/gi, "")
		.replace(/<style[\s\S]*?<\/style>/gi, "")
		.replace(/<[^>]+>/g, " ")
		.replace(/&[a-z#0-9]+;/gi, " ");
}

async function main() {
	// 快速路径：直接静态读取 fontConfig.ts，避免无本地子集字体时启动 tsx / subset-font
	const cfgText = await readFile("src/config/fontConfig.ts", "utf-8");
	const subsetBlock = cfgText.match(/subsetFonts:\s*\{([\s\S]*?)\}/);
	if (!subsetBlock || !subsetBlock[1].trim()) {
		console.log("Font subsetting skipped (no local subsetFonts configured).");
		return;
	}

	const { fontConfig, fontsList } = await import("../src/config/fontConfig.ts");
	const { collectUsedFontCssVars } = await import("../src/utils/fontHelper.ts");
	if (!fontConfig.enable || !fontConfig.subsetFonts) return;

	const usedVars = collectUsedFontCssVars(fontConfig);
	const targets = [];
	for (const [cssVar, opt] of Object.entries(fontConfig.subsetFonts)) {
		if (!usedVars.has(cssVar)) continue;
		const def = fontsList.find((f) => f.cssVariable === cssVar && f.provider === "local");
		const src = def?.options?.variants?.[0]?.src?.[0];
		if (!def || !src) continue;
		const srcStr = typeof src === "string" ? src : src.url;
		targets.push({ cssVar, src: srcStr, extraChars: opt?.extraChars || "" });
	}
	if (targets.length === 0) {
		console.log("Font subsetting skipped (no active local subset fonts).");
		return;
	}

	const htmlFiles = await walkFiles(DIST_DIR, new Set([".html"]));
	const charSet = new Set();
	for (const f of htmlFiles) {
		for (const ch of extractTextFromHtml(await readFile(f, "utf-8"))) {
			charSet.add(ch);
		}
	}
	if (charSet.size === 0) return;

	const { default: subsetFont } = await import("subset-font");
	await mkdir(OUTPUT_DIR, { recursive: true });

	const results = [];
	for (const t of targets) {
		const fontPath = resolveFontPath(t.src);
		const fontBuffer = await readFile(fontPath);
		const chars = [...new Set([...charSet, ...t.extraChars])].join("");
		const subsetBuffer = await subsetFont(fontBuffer, chars, {
			targetFormat: "woff2",
			preserveNameTable: true,
		});
		const hash = contentHash(subsetBuffer);
		await writeFile(path.join(OUTPUT_DIR, `${hash}.woff2`), subsetBuffer);
		results.push({
			hash,
			format: detectFontFormat(fontPath),
			originalHash: fullHash(fontBuffer),
			originalSize: fontBuffer.length,
		});
	}

	const distFonts = await walkFiles(DIST_DIR, new Set([".ttf", ".otf", ".woff", ".woff2"]));
	const distTextFiles = await walkFiles(DIST_DIR, new Set([".css", ".html"]));
	const originals = new Map();

	for (const r of results) {
		const matched = [];
		for (const f of distFonts) {
			const s = await stat(f);
			if (s.size === r.originalSize && fullHash(await readFile(f)) === r.originalHash) {
				matched.push(f);
			}
		}
		originals.set(r, matched);
	}

	for (const file of distTextFiles) {
		let content = await readFile(file, "utf-8");
		let changed = false;
		for (const r of results) {
			const subsetUrl = `/_astro/fonts/${r.hash}.woff2`;
			for (const orig of originals.get(r) ?? []) {
				const origUrl = `/${path.relative(DIST_DIR, orig).split(path.sep).join("/")}`;
				if (!content.includes(origUrl)) continue;
				const origExt = path.extname(orig).slice(1).toLowerCase();
				content = content
					.replaceAll(`url("${origUrl}") format("${r.format}")`, `url("${subsetUrl}") format("woff2")`)
					.replaceAll(`href="${origUrl}" as="font" type="font/${origExt}"`, `href="${subsetUrl}" as="font" type="font/woff2"`)
					.replaceAll(origUrl, subsetUrl);
				changed = true;
			}
		}
		if (changed) await writeFile(file, content, "utf-8");
	}

	for (const list of originals.values()) {
		for (const orig of list) {
			await unlink(orig);
		}
	}
}

const isEntry =
	process.argv[1] &&
	path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isEntry) {
	main().catch((err) => {
		console.error("Font subsetting failed:", err);
		process.exitCode = 1;
	});
}
