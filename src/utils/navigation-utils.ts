import { pathsEqual, url } from "@/utils/url-utils";

export { pathsEqual };

export function navigateToPage(
	targetUrl: string,
	options?: { replace?: boolean; force?: boolean },
): void {
	if (!targetUrl || typeof targetUrl !== "string") return;
	if (/^(?:https?:\/\/|\/\/)/i.test(targetUrl)) {
		window.open(targetUrl, "_blank", "noopener,noreferrer");
		return;
	}
	if (targetUrl.startsWith("#")) {
		document
			.getElementById(targetUrl.slice(1))
			?.scrollIntoView({ behavior: "smooth" });
		return;
	}
	if (typeof window !== "undefined" && window.swup) {
		try {
			window.swup.navigate(
				targetUrl,
				options?.replace ? { history: false } : undefined,
			);
			return;
		} catch {
			/* fall through */
		}
	}
	if (options?.replace) window.location.replace(targetUrl);
	else window.location.href = targetUrl;
}

export function isSwupReady(): boolean {
	return typeof window !== "undefined" && !!window.swup;
}

export function getCurrentPath(): string {
	return typeof window !== "undefined" ? window.location.pathname : "";
}

export function isHomePage(): boolean {
	return pathsEqual(getCurrentPath(), url("/"));
}

export function isPostPage(): boolean {
	return getCurrentPath().startsWith(url("/posts/"));
}
