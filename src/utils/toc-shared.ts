export interface TocInput {
	depth: number;
	slug: string;
	text: string;
}

export interface TocItem {
	headingId: string;
	href: string;
	depthLevel: 0 | 1 | 2;
	badgeKind: "index" | "dot" | "dot-sm";
	badgeIndex?: number;
	text: string;
	labelPrimary: boolean;
}

export function computeTocItems(
	headings: TocInput[],
	opts: { maxLevel: number },
): TocItem[] {
	if (!headings || headings.length === 0 || opts.maxLevel <= 0) return [];

	let minDepth = Number.POSITIVE_INFINITY;
	for (const h of headings) {
		if (Number.isFinite(h.depth) && h.depth < minDepth) {
			minDepth = h.depth;
		}
	}
	if (!Number.isFinite(minDepth)) return [];

	const items: TocItem[] = [];
	let indexCount = 1;

	for (const h of headings) {
		if (
			!h.slug ||
			!Number.isFinite(h.depth) ||
			h.depth >= minDepth + opts.maxLevel
		)
			continue;

		const depthLevel: 0 | 1 | 2 =
			h.depth === minDepth ? 0 : h.depth === minDepth + 1 ? 1 : 2;
		const badgeKind: "index" | "dot" | "dot-sm" =
			h.depth === minDepth
				? "index"
				: h.depth === minDepth + 1
					? "dot"
					: "dot-sm";
		const badgeIndex = badgeKind === "index" ? indexCount++ : undefined;
		const text = (h.text || "").replace(/#+\s*$/, "").trim() || h.slug;

		items.push({
			headingId: h.slug,
			href: `#${h.slug}`,
			depthLevel,
			badgeKind,
			badgeIndex,
			text,
			labelPrimary: h.depth <= minDepth + 1,
		});
	}

	return items;
}

export function escapeHtmlAttr(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;");
}

export function renderBadgeInnerHTML(item: TocItem): string {
	if (item.badgeKind === "index") return String(item.badgeIndex ?? "");
	if (item.badgeKind === "dot") return '<span class="toc-badge-dot"></span>';
	return '<span class="toc-badge-dot toc-badge-dot-sm"></span>';
}

export function renderTocItemHTML(item: TocItem): string {
	const escapedText = escapeHtmlAttr(item.text);
	const escapedHref = escapeHtmlAttr(item.href);
	const escapedId = escapeHtmlAttr(item.headingId);
	return `<a href="${escapedHref}" class="toc-item toc-level-${item.depthLevel}" data-heading-id="${escapedId}" aria-label="${escapedText}" title="${escapedText}"><div class="toc-badge ${item.badgeKind === "index" ? "toc-badge-index" : ""}">${renderBadgeInnerHTML(item)}</div><div class="toc-label ${item.labelPrimary ? "toc-label-primary" : "toc-label-secondary"}">${escapedText}</div></a>`;
}
