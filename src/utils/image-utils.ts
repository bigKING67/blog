import { coverImageConfig } from "../config/coverImageConfig";
import { siteConfig } from "../config/siteConfig";
import type { ImageFormat } from "../types/config";

const { randomCoverImage } = coverImageConfig;

function getSeedHash(seed?: string): number {
	if (!seed) return 0;
	let acc = 0;
	for (let i = 0; i < seed.length; i++) {
		acc = ((acc << 5) - acc + seed.charCodeAt(i)) | 0;
	}
	return Math.abs(acc);
}

function appendSeedParam(apiUrl: string, hash: number): string {
	if (hash === 0) return apiUrl;
	const separator = apiUrl.includes("?") ? "&" : "?";
	return `${apiUrl}${separator}v=${hash}`;
}

export function processCoverImageSync(
	image: string | undefined,
	seed?: string,
): string {
	if (!image) return "";
	if (image !== "api") return image;
	if (!randomCoverImage.enable || !randomCoverImage.apis?.length) return "";
	return appendSeedParam(randomCoverImage.apis[0], getSeedHash(seed));
}

export function getApiUrlList(
	image: string | undefined,
	seed?: string,
): string[] {
	if (image !== "api" || !randomCoverImage.enable || !randomCoverImage.apis) {
		return [];
	}
	const hash = getSeedHash(seed);
	return randomCoverImage.apis.map((api) => appendSeedParam(api, hash));
}

export function getImageFormats(): ImageFormat[] {
	const formatConfig = siteConfig.imageOptimization?.formats ?? "both";
	if (formatConfig === "avif") return ["avif"];
	if (formatConfig === "webp") return ["webp"];
	return ["avif", "webp"];
}

export function getImageQuality(): number {
	return siteConfig.imageOptimization?.quality ?? 80;
}

export function getFallbackFormat(): "avif" | "webp" {
	return siteConfig.imageOptimization?.formats === "avif" ? "avif" : "webp";
}

/**
 * 线性时间 O(N + M) 通配符主机名匹配（仅 `*` 为通配符，大小写不敏感）。
 * 相比正则方案：完全免疫正则元字符注入与 ReDoS 回溯爆炸，且无需每次分配 RegExp。
 */
export function matchHostnameGlob(pattern: string, hostname: string): boolean {
	const p = pattern.toLowerCase();
	const s = hostname.toLowerCase();
	let pi = 0;
	let si = 0;
	let starIdx = -1;
	let matchIdx = 0;

	while (si < s.length) {
		if (pi < p.length && p[pi] === s[si]) {
			pi++;
			si++;
		} else if (pi < p.length && p[pi] === "*") {
			starIdx = pi;
			matchIdx = si;
			pi++;
		} else if (starIdx !== -1) {
			pi = starIdx + 1;
			matchIdx++;
			si = matchIdx;
		} else {
			return false;
		}
	}

	while (pi < p.length && p[pi] === "*") {
		pi++;
	}
	return pi === p.length;
}

export function matchesNoReferrerDomain(
	urlStr: string,
	domains: readonly string[],
): boolean {
	if (!domains.length || !/^https?:\/\//i.test(urlStr)) return false;
	try {
		const hostname = new URL(urlStr).hostname;
		if (!hostname) return false;
		for (let i = 0; i < domains.length; i++) {
			if (matchHostnameGlob(domains[i], hostname)) return true;
		}
		return false;
	} catch {
		return false;
	}
}

export function shouldAddNoReferrer(urlStr: string): boolean {
	const domains = siteConfig.imageOptimization?.noReferrerDomains;
	if (!domains || domains.length === 0) return false;
	return matchesNoReferrerDomain(urlStr, domains);
}
