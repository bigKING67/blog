import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SRC_DIR = "src";
const PUBLIC_DIR = "public";
const OUTPUT_FILE = "src/constants/lqips.json";
const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);
const IGNORED_PREFIXES = [
	"public/favicon/",
	"public/pio/",
	"public/assets/images/effects/",
	"public/assets/music/",
];

export function filePathToKey(filePath) {
	const normalized = filePath.replace(/\\/g, "/").replace(/^\.\//, "");
	if (normalized === PUBLIC_DIR || normalized.startsWith(`${PUBLIC_DIR}/`)) {
		return `public:${normalized.slice(PUBLIC_DIR.length + 1)}`;
	}
	if (normalized === SRC_DIR || normalized.startsWith(`${SRC_DIR}/`)) {
		return `src:${normalized.slice(SRC_DIR.length + 1)}`;
	}
	return `src:${normalized}`;
}

export function isIgnoredImagePath(relPosixPath) {
	return IGNORED_PREFIXES.some((prefix) => relPosixPath.startsWith(prefix));
}

function rgbToHex(r, g, b) {
	const hex = (n) => Math.max(0, Math.min(255, n | 0)).toString(16).padStart(2, "0");
	return `${hex(r)}${hex(g)}${hex(b)}`;
}

async function scanImages(dir) {
	const results = [];
	let entries;
	try {
		entries = await readdir(dir, { withFileTypes: true });
	} catch {
		return results;
	}
	for (const entry of entries) {
		const relPosix = `${dir}/${entry.name}`;
		if (entry.isDirectory()) {
			if (isIgnoredImagePath(`${relPosix}/`)) continue;
			results.push(...(await scanImages(relPosix)));
		} else if (entry.isFile()) {
			const ext = path.extname(entry.name).toLowerCase();
			if (!IMAGE_EXTS.has(ext) || isIgnoredImagePath(relPosix)) continue;
			results.push(relPosix);
		}
	}
	return results;
}

async function main() {
	let existingLqips = {};
	let rawExisting = "";
	try {
		rawExisting = await readFile(OUTPUT_FILE, "utf-8");
		existingLqips = JSON.parse(rawExisting);
	} catch {
		existingLqips = {};
	}

	const files = [
		...(await scanImages(SRC_DIR)),
		...(await scanImages(PUBLIC_DIR)),
	].sort();

	if (files.length === 0) return;

	const currentKeys = new Set(files.map(filePathToKey));
	const nextLqips = {};
	let changed = false;

	for (const key of Object.keys(existingLqips)) {
		if (currentKeys.has(key)) {
			nextLqips[key] = existingLqips[key];
		} else {
			changed = true;
		}
	}

	const newFiles = files.filter((file) => !(filePathToKey(file) in nextLqips));
	if (newFiles.length > 0) {
		// 仅在真正有新增图片时才按需加载 sharp，无新增时跳过 ~1s+ 启动开销
		const { default: sharp } = await import("sharp");
		await Promise.all(
			newFiles.map(async (file) => {
				try {
					const { data, info } = await sharp(path.resolve(file))
						.resize(2, 2, { fit: "fill" })
						.raw()
						.toBuffer({ resolveWithObject: true });
					const ch = info.channels;
					const compact =
						rgbToHex(data[0], data[1], data[2]) +
						rgbToHex(data[ch], data[ch + 1], data[ch + 2]) +
						rgbToHex(data[3 * ch], data[3 * ch + 1], data[3 * ch + 2]);
					nextLqips[filePathToKey(file)] = compact;
					changed = true;
				} catch (error) {
					console.error(`Error processing ${file}:`, error);
				}
			}),
		);
	}

	const sortedEntries = Object.fromEntries(
		Object.keys(nextLqips)
			.sort()
			.map((k) => [k, nextLqips[k]]),
	);
	const serialized = `${JSON.stringify(sortedEntries, null, 2)}\n`;

	if (changed || serialized !== rawExisting) {
		await mkdir(path.dirname(OUTPUT_FILE), { recursive: true });
		await writeFile(OUTPUT_FILE, serialized, "utf-8");
	}

	console.log(
		`LQIPs ready: ${files.length} images (${newFiles.length} new).`,
	);
}

const isEntry =
	process.argv[1] &&
	path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isEntry) {
	main().catch((err) => {
		console.error(err);
		process.exitCode = 1;
	});
}
