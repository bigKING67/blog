import type { CollectionEntry } from "astro:content";

export type SortableDynamic = {
	id: string;
	data: {
		pinned?: boolean;
		published: Date;
	};
};

export function compareDynamics(
	a: SortableDynamic,
	b: SortableDynamic,
): number {
	const pinA = a.data.pinned ? 1 : 0;
	const pinB = b.data.pinned ? 1 : 0;
	if (pinA !== pinB) return pinB - pinA;

	const diff = b.data.published.getTime() - a.data.published.getTime();
	if (diff !== 0) return diff;

	if (a.id < b.id) return -1;
	if (a.id > b.id) return 1;
	return 0;
}

export const sortDynamics = (
	entries: ReadonlyArray<CollectionEntry<"dynamic">>,
): CollectionEntry<"dynamic">[] => [...entries].sort(compareDynamics);

export const dynamicSlug = (id: string): string =>
	id.replace(/\.(md|mdx)$/i, "");

export const dynamicAnchor = (id: string): string =>
	`dynamic-${id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;

export const dynamicPlainText = (entry: CollectionEntry<"dynamic">): string =>
	(entry.body || "")
		.replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
		.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
		.replace(/<[^>]+>/g, " ")
		.replace(/[#>*_`~[\]()-]/g, " ")
		.replace(/\s+/g, " ")
		.trim();

export const dynamicSearchText = (entry: CollectionEntry<"dynamic">): string =>
	[dynamicPlainText(entry), entry.data.location]
		.filter(Boolean)
		.join(" ")
		.toLocaleLowerCase();
