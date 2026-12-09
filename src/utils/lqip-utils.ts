import lqipData from "@constants/lqips.json";

const lqips: Record<string, string> = lqipData as Record<string, string>;
const HEX18_RE = /^[0-9a-f]{18}$/i;

const DEFAULT_GRADIENT =
	"linear-gradient(135deg, #d6d3d1 0%, #a8a29e 50%, #d6d3d1 100%)";

function normalizePath(p: string): string {
	return p
		.replace(/\\/g, "/")
		.replace(/\/\.\//g, "/")
		.replace(/\/+/g, "/")
		.replace(/^\/+/, "");
}

export function decodeLqipCompact(
	compact: string | undefined,
): string | undefined {
	if (!compact || !HEX18_RE.test(compact)) return undefined;
	const c1 = `#${compact.slice(0, 6)}`;
	const c2 = `#${compact.slice(6, 12)}`;
	const c3 = `#${compact.slice(12, 18)}`;
	return `linear-gradient(135deg, ${c1} 0%, ${c2} 50%, ${c3} 100%)`;
}

export function getLqipGradient(
	src: string,
	basePath?: string,
	isPublic?: boolean,
): string | undefined {
	if (isPublic) {
		const relativePath = normalizePath(src);
		const compact = lqips[`public:${relativePath}`] ?? lqips[relativePath];
		return decodeLqipCompact(compact);
	}

	const normSrc = normalizePath(src);
	const fullPath = basePath ? normalizePath(`${basePath}/${normSrc}`) : normSrc;
	const compact =
		lqips[`src:${fullPath}`] ??
		lqips[`src:${normSrc}`] ??
		lqips[fullPath] ??
		lqips[normSrc];
	return decodeLqipCompact(compact);
}

export function isExternalImage(src: string): boolean {
	return /^(?:https?:\/\/|data:)/i.test(src);
}

export function getLqipStyle(
	src: string,
	basePath?: string,
	isPublic?: boolean,
): string | undefined {
	if (isExternalImage(src)) return undefined;
	const gradient = getLqipGradient(src, basePath, isPublic);
	return gradient ? `background: ${gradient}` : undefined;
}

export function getLqipProps(
	src: string,
	basePath?: string,
	isPublic?: boolean,
): { style: string } {
	if (isExternalImage(src)) return { style: "background: var(--muted)" };
	const style = getLqipStyle(src, basePath, isPublic);
	return { style: style || `background: ${DEFAULT_GRADIENT}` };
}
