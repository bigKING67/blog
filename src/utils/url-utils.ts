import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";

const EXTERNAL_SCHEME_RE = /^(?:https?:\/\/|\/\/|mailto:|tel:|data:|#)/i;

export function removeFileExtension(id: string): string {
	return id.replace(/\.(md|mdx|markdown)$/i, "");
}

export function normalizePathname(raw: string): string {
	const withoutHash = raw.split("#", 1)[0] ?? "";
	const withoutQuery = withoutHash.split("?", 1)[0] ?? "";
	return withoutQuery
		.replace(/\/+/g, "/")
		.replace(/^\/+|\/+$/g, "")
		.toLowerCase();
}

export function pathsEqual(path1: string, path2: string): boolean {
	return normalizePathname(path1) === normalizePathname(path2);
}

export function joinUrl(...parts: string[]): string {
	const first = parts[0] ?? "";
	if (/^https?:\/\//i.test(first)) {
		const idx = first.indexOf("://");
		const scheme = first.slice(0, idx + 3);
		const rest = [first.slice(idx + 3), ...parts.slice(1)]
			.join("/")
			.replace(/\/+/g, "/");
		return `${scheme}${rest}`;
	}
	if (first.startsWith("//")) {
		const rest = [first.slice(2), ...parts.slice(1)]
			.join("/")
			.replace(/\/+/g, "/");
		return `//${rest}`;
	}
	return parts.join("/").replace(/\/+/g, "/");
}

export function getPostUrlBySlug(slug: string): string {
	return url(`/posts/${removeFileExtension(slug)}/`);
}

export function getTagUrl(tag: string): string {
	const trimmed = tag.trim();
	if (!trimmed) return url("/archive/");
	return url(`/archive/?tag=${encodeURIComponent(trimmed)}`);
}

export function getCategoryUrl(category: string | null): string {
	const trimmed = category?.trim() ?? "";
	if (
		!trimmed ||
		trimmed.toLowerCase() === i18n(I18nKey.uncategorized).toLowerCase()
	) {
		return url("/archive/?uncategorized=true");
	}
	return url(`/archive/?category=${encodeURIComponent(trimmed)}`);
}

export function getDir(path: string): string {
	const pathWithoutExt = removeFileExtension(path);
	const lastSlashIndex = pathWithoutExt.lastIndexOf("/");
	if (lastSlashIndex < 0) return "/";
	return pathWithoutExt.substring(0, lastSlashIndex + 1);
}

export function getFileDirFromPath(filePath: string): string {
	return filePath.replace(/^src\//, "").replace(/\/[^/]+$/, "");
}

export function getSearchUrl(query: string): string {
	return url(`/search/?q=${encodeURIComponent(query.trim())}`);
}

export function url(path: string): string {
	if (EXTERNAL_SCHEME_RE.test(path)) {
		return path;
	}
	const base =
		typeof import.meta !== "undefined" && import.meta.env?.BASE_URL
			? import.meta.env.BASE_URL
			: "/";
	return joinUrl("", base, path);
}
