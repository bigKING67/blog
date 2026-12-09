import {
	BANNER_HEIGHT_EXTEND,
	DARK_MODE,
	DEFAULT_THEME,
	LIGHT_MODE,
	SYSTEM_MODE,
	WALLPAPER_BANNER,
	WALLPAPER_FULLSCREEN,
	WALLPAPER_NONE,
	WALLPAPER_OVERLAY,
} from "@constants/constants";
import type { LIGHT_DARK_MODE, WALLPAPER_MODE } from "@/types/config";
import {
	backgroundWallpaper,
	displaySettingsConfig,
	expressiveCodeConfig,
	siteConfig,
} from "../config";
import { isHomePage as checkIsHomePage } from "./layout-utils";

declare global {
	interface Window {
		initSemifullScrollDetection?: () => void;
		semifullScrollHandler?: () => void;
	}
}

const VALID_THEMES = new Set<string>([LIGHT_MODE, DARK_MODE, SYSTEM_MODE]);
const VALID_WALLPAPERS = new Set<string>([
	WALLPAPER_BANNER,
	WALLPAPER_FULLSCREEN,
	WALLPAPER_OVERLAY,
	WALLPAPER_NONE,
]);

export function clampRange(
	raw: number | string | null | undefined,
	min: number,
	max: number,
	fallback: number,
): number {
	if (raw === null || raw === undefined || raw === "") return fallback;
	const n = typeof raw === "number" ? raw : Number.parseFloat(raw);
	if (!Number.isFinite(n)) return fallback;
	return Math.min(max, Math.max(min, n));
}

export function clampHue(
	raw: number | string | null | undefined,
	fallback = 165,
): number {
	const safeFallback = Number.isFinite(fallback)
		? Math.min(360, Math.max(0, fallback))
		: 165;
	return Math.round(clampRange(raw, 0, 360, safeFallback));
}

export function normalizeTheme(
	raw: string | null | undefined,
	fallback: LIGHT_DARK_MODE = DEFAULT_THEME,
): LIGHT_DARK_MODE {
	return raw && VALID_THEMES.has(raw) ? (raw as LIGHT_DARK_MODE) : fallback;
}

export function normalizeWallpaperMode(
	raw: string | null | undefined,
	fallback: WALLPAPER_MODE = WALLPAPER_BANNER,
): WALLPAPER_MODE {
	return raw && VALID_WALLPAPERS.has(raw) ? (raw as WALLPAPER_MODE) : fallback;
}

function readStorage(key: string): string | null {
	if (typeof window === "undefined" || !window.localStorage) return null;
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
}

function writeStorage(key: string, value: string): void {
	if (typeof window === "undefined" || !window.localStorage) return;
	try {
		localStorage.setItem(key, value);
	} catch {
		/* ignore storage quota/privacy errors */
	}
}

function resolveDeviceToggle(
	cfg: boolean | { desktop?: boolean; mobile?: boolean } | undefined,
	fallback: boolean,
): boolean {
	if (typeof cfg === "boolean") return cfg;
	if (cfg && typeof cfg === "object") {
		const isDesktop =
			typeof window !== "undefined" ? window.innerWidth >= 768 : true;
		return (isDesktop ? cfg.desktop : cfg.mobile) ?? fallback;
	}
	return fallback;
}

export function getDefaultHue(): number {
	if (typeof document === "undefined") return siteConfig.themeColor.hue;
	const raw = document.getElementById("config-carrier")?.dataset.hue;
	return clampHue(raw, siteConfig.themeColor.hue);
}

export function getHue(): number {
	return clampHue(readStorage("hue"), getDefaultHue());
}

export function setHue(hue: number): void {
	const safe = clampHue(hue, getDefaultHue());
	writeStorage("hue", String(safe));
	if (typeof document !== "undefined") {
		document.documentElement.style.setProperty("--hue", String(safe));
	}
}

export function getDefaultTheme(): LIGHT_DARK_MODE {
	return siteConfig.themeColor.defaultMode ?? DEFAULT_THEME;
}

export function getSystemTheme(): LIGHT_DARK_MODE {
	if (typeof window === "undefined") return LIGHT_MODE;
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? DARK_MODE
		: LIGHT_MODE;
}

export function resolveTheme(theme: LIGHT_DARK_MODE): LIGHT_DARK_MODE {
	return theme === SYSTEM_MODE ? getSystemTheme() : theme;
}

export function getStoredTheme(): LIGHT_DARK_MODE {
	return normalizeTheme(readStorage("theme"), getDefaultTheme());
}

export function applyThemeToDocument(theme: LIGHT_DARK_MODE): void {
	if (typeof document === "undefined") return;
	const targetIsDark = resolveTheme(theme) === DARK_MODE;
	const root = document.documentElement;
	if (root.classList.contains("dark") !== targetIsDark) {
		root.classList.toggle("dark", targetIsDark);
	}
	const expected = targetIsDark
		? expressiveCodeConfig.darkTheme
		: expressiveCodeConfig.lightTheme;
	if (root.getAttribute("data-theme") !== expected) {
		root.setAttribute("data-theme", expected);
	}
}

let systemThemeListener: ((e: MediaQueryListEvent) => void) | null = null;

export function setupSystemThemeListener(): void {
	if (typeof window === "undefined") return;
	const mq = window.matchMedia("(prefers-color-scheme: dark)");
	if (systemThemeListener) {
		mq.removeEventListener("change", systemThemeListener);
	}
	systemThemeListener = () => {
		if (getStoredTheme() === SYSTEM_MODE) {
			applyThemeToDocument(SYSTEM_MODE);
			window.dispatchEvent(new CustomEvent("theme-change"));
		}
	};
	mq.addEventListener("change", systemThemeListener);
}

export function setTheme(theme: LIGHT_DARK_MODE): void {
	const safe = normalizeTheme(theme, getDefaultTheme());
	writeStorage("theme", safe);
	applyThemeToDocument(safe);
	if (safe === SYSTEM_MODE) setupSystemThemeListener();
	if (typeof window !== "undefined") {
		window.dispatchEvent(
			new CustomEvent("theme-change", { detail: { theme: safe } }),
		);
	}
}

export function initThemeListener(): void {
	if (typeof window === "undefined") return;
	setupSystemThemeListener();
	applyThemeToDocument(getStoredTheme());
}

/**
 * 统一的壁纸与主内容区布局同步（单一真源，取代 Layout.astro 与 setting-utils.ts 中 5 处重复逻辑）
 */
export function syncWallpaperLayout(mode: WALLPAPER_MODE): void {
	if (typeof document === "undefined" || typeof window === "undefined") return;
	const root = document.documentElement;
	const body = document.body;
	if (!body) return;

	const isHome = checkIsHomePage(window.location.pathname);
	const isMobile = window.innerWidth < 1024;
	const isBanner = mode === WALLPAPER_BANNER;
	const isFullscreen = mode === WALLPAPER_FULLSCREEN;
	const isOverlay = mode === WALLPAPER_OVERLAY;
	const isNone = mode === WALLPAPER_NONE;

	root.setAttribute("data-wallpaper-mode", mode);
	body.classList.toggle("enable-banner", isBanner);
	body.classList.toggle("no-banner-layout", !isBanner);
	body.classList.toggle("wallpaper-transparent", isOverlay);

	const wrapper = document.getElementById("wallpaper-wrapper");
	if (wrapper) {
		wrapper.classList.toggle("wallpaper-overlay", isOverlay);
		wrapper.classList.toggle("wallpaper-fullscreen", isFullscreen);
		const hideOnMobileNonHome =
			isMobile && !isHome && (isBanner || isFullscreen);
		if (isNone || hideOnMobileNonHome) {
			wrapper.style.display = "none";
			wrapper.classList.toggle("hidden", isNone);
			wrapper.classList.toggle("opacity-0", isNone);
			wrapper.classList.toggle("mobile-hide-banner", hideOnMobileNonHome);
		} else {
			wrapper.style.display = "block";
			wrapper.classList.remove("hidden", "opacity-0", "mobile-hide-banner");
			wrapper.classList.add("opacity-100");
			wrapper.style.top = isBanner ? `-${BANNER_HEIGHT_EXTEND}vh` : "";
		}
	}

	const mainEl = document.querySelector<HTMLElement>(
		".w-full.z-30.pointer-events-none",
	);
	if (mainEl) {
		const isMobileNonHome = isMobile && !isHome;
		mainEl.classList.toggle("mobile-main-no-banner", isMobileNonHome);
		mainEl.classList.toggle("no-banner-layout", !isBanner);
		if (isFullscreen && !isMobileNonHome) {
			mainEl.style.position = "relative";
			mainEl.style.zIndex = "30";
			mainEl.style.setProperty("top", "0", "important");
			mainEl.style.setProperty("margin-top", "1rem", "important");
		} else if (isMobile && isHome && isBanner) {
			mainEl.style.removeProperty("top");
			mainEl.style.position = "";
			mainEl.style.zIndex = "";
			mainEl.style.setProperty("margin-top", "0", "important");
		} else if (isMobileNonHome || isOverlay || isNone) {
			mainEl.style.setProperty("top", "5.5rem", "important");
			mainEl.style.position = "";
			mainEl.style.zIndex = "";
			mainEl.style.setProperty("margin-top", "0", "important");
		} else {
			mainEl.style.setProperty(
				"top",
				"calc(var(--banner-height) - 3.5rem)",
				"important",
			);
			mainEl.style.position = "";
			mainEl.style.zIndex = "";
			mainEl.style.setProperty("margin-top", "0", "important");
		}
		mainEl.style.visibility = "visible";
	}

	const homeOverlay = document.querySelector<HTMLElement>(
		".banner-home-text-overlay",
	);
	if (homeOverlay) {
		homeOverlay.classList.toggle(
			"hidden",
			!((isBanner || isFullscreen) && isHome),
		);
	}

	const navbar = document.getElementById("navbar");
	if (navbar) {
		const blurOn =
			isBanner && (backgroundWallpaper.common?.navbar?.enableBlur ?? true);
		navbar.setAttribute("data-enable-blur", String(blurOn));
		navbar.style.setProperty(
			"--navbar-glass-blur",
			`${blurOn ? (backgroundWallpaper.common?.navbar?.blur ?? 5) : 0}px`,
		);
	}
}

export function getStoredWallpaperMode(): WALLPAPER_MODE {
	const fallback = backgroundWallpaper.mode;
	if (!displaySettingsConfig.wallpaperModeSwitchable) return fallback;
	return normalizeWallpaperMode(readStorage("wallpaperMode"), fallback);
}

export function applyWallpaperModeToDocument(mode: WALLPAPER_MODE): void {
	syncWallpaperLayout(mode);
	if (mode === WALLPAPER_OVERLAY) {
		applyStoredOverlaySettingsToDocument();
	}
}

export function setWallpaperMode(mode: WALLPAPER_MODE): void {
	const safe = normalizeWallpaperMode(mode, backgroundWallpaper.mode);
	writeStorage("wallpaperMode", safe);
	applyWallpaperModeToDocument(safe);
	if (typeof window !== "undefined") {
		window.dispatchEvent(
			new CustomEvent("wallpaperModeChange", { detail: { mode: safe } }),
		);
	}
}

export function initWallpaperMode(): void {
	applyWallpaperModeToDocument(getStoredWallpaperMode());
}

export function getDefaultOverlayOpacity(): number {
	return backgroundWallpaper.overlay?.opacity ?? 0.8;
}
export function getDefaultOverlayBlur(): number {
	return backgroundWallpaper.overlay?.blur ?? 10;
}
export function getDefaultOverlayCardOpacity(): number {
	return backgroundWallpaper.overlay?.cardOpacity ?? 0.6;
}

export function getStoredOverlayOpacity(): number {
	return clampRange(
		readStorage("overlayOpacity"),
		0,
		1,
		getDefaultOverlayOpacity(),
	);
}
export function getStoredOverlayBlur(): number {
	return clampRange(readStorage("overlayBlur"), 0, 50, getDefaultOverlayBlur());
}
export function getStoredOverlayCardOpacity(): number {
	return clampRange(
		readStorage("overlayCardOpacity"),
		0,
		1,
		getDefaultOverlayCardOpacity(),
	);
}

export function applyOverlayOpacityToDocument(opacity: number): void {
	const v = clampRange(opacity, 0, 1, getDefaultOverlayOpacity());
	document
		.getElementById("wallpaper-wrapper")
		?.style.setProperty("--overlay-opacity", String(v));
}
export function applyOverlayBlurToDocument(blur: number): void {
	const v = clampRange(blur, 0, 50, getDefaultOverlayBlur());
	document
		.getElementById("wallpaper-wrapper")
		?.style.setProperty("--overlay-blur", `${v}px`);
}
export function applyOverlayCardOpacityToDocument(cardOpacity: number): void {
	const v = clampRange(cardOpacity, 0, 1, getDefaultOverlayCardOpacity());
	document.documentElement.style.setProperty(
		"--card-transparent-opacity",
		String(v),
	);
}

export function setOverlayOpacity(opacity: number): void {
	const v = clampRange(opacity, 0, 1, getDefaultOverlayOpacity());
	writeStorage("overlayOpacity", String(v));
	applyOverlayOpacityToDocument(v);
}
export function setOverlayBlur(blur: number): void {
	const v = clampRange(blur, 0, 50, getDefaultOverlayBlur());
	writeStorage("overlayBlur", String(v));
	applyOverlayBlurToDocument(v);
}
export function setOverlayCardOpacity(cardOpacity: number): void {
	const v = clampRange(cardOpacity, 0, 1, getDefaultOverlayCardOpacity());
	writeStorage("overlayCardOpacity", String(v));
	applyOverlayCardOpacityToDocument(v);
}

export function applyStoredOverlaySettingsToDocument(): void {
	if (typeof document === "undefined") return;
	applyOverlayOpacityToDocument(getStoredOverlayOpacity());
	applyOverlayBlurToDocument(getStoredOverlayBlur());
	applyOverlayCardOpacityToDocument(getStoredOverlayCardOpacity());
}

function readBool(key: string, fallback: boolean): boolean {
	const v = readStorage(key);
	return v === null ? fallback : v === "true";
}

export function getDefaultWavesEnabled(): boolean {
	return resolveDeviceToggle(backgroundWallpaper.common?.waves?.enable, true);
}
export function getStoredWavesEnabled(): boolean {
	return displaySettingsConfig.wavesSwitchable
		? readBool("wavesEnabled", getDefaultWavesEnabled())
		: getDefaultWavesEnabled();
}
export function setWavesEnabled(enabled: boolean): void {
	writeStorage("wavesEnabled", String(enabled));
	document.documentElement.setAttribute("data-waves-enabled", String(enabled));
}

export function getDefaultGradientEnabled(): boolean {
	return resolveDeviceToggle(
		backgroundWallpaper.common?.gradient?.enable,
		true,
	);
}
export function getStoredGradientEnabled(): boolean {
	return displaySettingsConfig.gradientSwitchable
		? readBool("gradientEnabled", getDefaultGradientEnabled())
		: getDefaultGradientEnabled();
}
export function setGradientEnabled(enabled: boolean): void {
	writeStorage("gradientEnabled", String(enabled));
	document.documentElement.setAttribute(
		"data-gradient-enabled",
		String(enabled),
	);
}

export function getDefaultBannerTitleEnabled(): boolean {
	return backgroundWallpaper.common?.homeText?.enable ?? true;
}
export function getStoredBannerTitleEnabled(): boolean {
	return displaySettingsConfig.bannerTitleSwitchable
		? readBool("bannerTitleEnabled", getDefaultBannerTitleEnabled())
		: getDefaultBannerTitleEnabled();
}
export function setBannerTitleEnabled(enabled: boolean): void {
	writeStorage("bannerTitleEnabled", String(enabled));
	document.documentElement.setAttribute(
		"data-banner-title-enabled",
		String(enabled),
	);
}

export function getDefaultCardBorderEnabled(): boolean {
	return siteConfig.card?.border ?? false;
}
export function getStoredCardBorderEnabled(): boolean {
	return readBool("cardBorderEnabled", getDefaultCardBorderEnabled());
}
export function setCardBorderEnabled(enabled: boolean): void {
	writeStorage("cardBorderEnabled", String(enabled));
	document.documentElement.classList.toggle("enable-card-border", enabled);
}

export function getDefaultCardFollowThemeEnabled(): boolean {
	return siteConfig.card?.followTheme ?? false;
}
export function getStoredCardFollowThemeEnabled(): boolean {
	return readBool("cardFollowThemeEnabled", getDefaultCardFollowThemeEnabled());
}
export function setCardFollowThemeEnabled(enabled: boolean): void {
	writeStorage("cardFollowThemeEnabled", String(enabled));
	document.body.classList.toggle("card-follow-theme-hue", enabled);
}
