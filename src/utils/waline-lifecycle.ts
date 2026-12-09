export interface WalineInstance {
	destroy?: () => void;
}

export interface WalineModule {
	init: (config: Record<string, unknown>) => WalineInstance | undefined;
}

export interface WalineMountElement {
	readonly isConnected: boolean;
	readonly dataset: {
		walineConfig?: string;
	};
}

export interface WalineControllerDeps {
	getMountEl?: () => WalineMountElement | null;
	getSearch?: () => string;
	ensureStylesheet?: () => void;
	loadModule?: () => Promise<WalineModule>;
	onError?: (error: unknown) => void;
}

export interface WalineController {
	mount: () => Promise<boolean>;
	unmount: () => void;
	getGeneration: () => number;
	hasActiveInstance: () => boolean;
}

const WALINE_CSS_URL = "https://unpkg.com/@waline/client@v3/dist/waline.css";
const WALINE_JS_URL = "https://unpkg.com/@waline/client@v3/dist/waline.js";

function defaultEnsureStylesheet(): void {
	if (typeof document === "undefined") return;
	if (document.querySelector('link[data-waline-css="true"]')) return;
	const link = document.createElement("link");
	link.rel = "stylesheet";
	link.href = WALINE_CSS_URL;
	link.dataset.walineCss = "true";
	document.head.appendChild(link);
}

let cachedModulePromise: Promise<WalineModule> | null = null;

function defaultLoadModule(): Promise<WalineModule> {
	if (!cachedModulePromise) {
		cachedModulePromise = (
			import(/* @vite-ignore */ WALINE_JS_URL) as Promise<WalineModule>
		).catch((error: unknown) => {
			cachedModulePromise = null;
			throw error;
		});
	}
	return cachedModulePromise;
}

/**
 * Race-free Waline lifecycle controller for Swup SPA transitions (CE#37).
 *
 * Invariants:
 * 1. Never invokes `init()` after the mount element disconnects or Swup advances generation.
 * 2. Destroys any previous instance before creating a new one (at most 1 live instance).
 * 3. Destroys active instances and invalidates in-flight imports on `unmount()`.
 */
export function createWalineController(
	deps: WalineControllerDeps = {},
): WalineController {
	const getMountEl =
		deps.getMountEl ??
		(() =>
			typeof document !== "undefined"
				? (document.getElementById("waline") as WalineMountElement | null)
				: null);
	const getSearch =
		deps.getSearch ??
		(() => (typeof window !== "undefined" ? window.location.search : ""));
	const ensureStylesheet = deps.ensureStylesheet ?? defaultEnsureStylesheet;
	const loadModule = deps.loadModule ?? defaultLoadModule;
	const onError =
		deps.onError ??
		((error: unknown) => {
			console.error("[Waline] Failed to initialize:", error);
		});

	let generation = 0;
	let activeInstance: WalineInstance | null = null;

	function destroyActive(): void {
		const inst = activeInstance;
		activeInstance = null;
		if (inst?.destroy) {
			try {
				inst.destroy();
			} catch {
				// Ignore teardown errors from partially initialized third-party widgets.
			}
		}
	}

	function unmount(): void {
		generation += 1;
		destroyActive();
	}

	async function mount(): Promise<boolean> {
		const el = getMountEl();
		if (!el?.isConnected || !el.dataset.walineConfig) {
			unmount();
			return false;
		}

		let parsedConfig: Record<string, unknown>;
		try {
			parsedConfig = JSON.parse(el.dataset.walineConfig) as Record<
				string,
				unknown
			>;
		} catch (error) {
			unmount();
			onError(error);
			return false;
		}

		const gen = ++generation;
		destroyActive();
		ensureStylesheet();

		let mod: WalineModule;
		try {
			mod = await loadModule();
		} catch (error) {
			if (gen === generation && el.isConnected && getMountEl() === el) {
				onError(error);
			}
			return false;
		}

		// Stale guard: abort silently if Swup navigated away or replaced #waline while awaiting import.
		if (gen !== generation || !el.isConnected || getMountEl() !== el) {
			return false;
		}

		const requestedPath = new URLSearchParams(getSearch()).get("path");
		const effectiveConfig: Record<string, unknown> = requestedPath
			? { ...parsedConfig, path: requestedPath }
			: parsedConfig;

		try {
			activeInstance = mod.init(effectiveConfig) ?? null;
			return true;
		} catch (error) {
			if (gen === generation && el.isConnected && getMountEl() === el) {
				onError(error);
			}
			return false;
		}
	}

	return {
		mount,
		unmount,
		getGeneration: () => generation,
		hasActiveInstance: () => activeInstance !== null,
	};
}

export const walineController: WalineController = createWalineController();
