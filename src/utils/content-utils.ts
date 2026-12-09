import { type CollectionEntry, getCollection } from "astro:content";
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { getCategoryUrl } from "@utils/url-utils";
import getReadingTime from "reading-time";
import { POST_CATEGORIES } from "@/config/categoryConfig";

export type SortablePost = {
	id: string;
	data: {
		pinned?: boolean;
		published: Date | string;
	};
};

/**
 * 严格弱序（Strict Weak Ordering）比较器：
 * 1. pinned 优先
 * 2. published 降序
 * 3. id 字典序升序作为确定性平局决胜
 */
export function comparePosts(a: SortablePost, b: SortablePost): number {
	const pinA = a.data.pinned ? 1 : 0;
	const pinB = b.data.pinned ? 1 : 0;
	if (pinA !== pinB) return pinB - pinA;

	const timeA = new Date(a.data.published).getTime();
	const timeB = new Date(b.data.published).getTime();
	if (timeA !== timeB) return timeB - timeA;

	if (a.id < b.id) return -1;
	if (a.id > b.id) return 1;
	return 0;
}

const titleSegmenter = new Intl.Segmenter("zh", { granularity: "word" });

let cachedProdPosts: Promise<CollectionEntry<"posts">[]> | null = null;

async function getRawSortedPosts(): Promise<CollectionEntry<"posts">[]> {
	const load = async (): Promise<CollectionEntry<"posts">[]> => {
		const allBlogPosts = await getCollection("posts", ({ data }) =>
			import.meta.env.PROD ? data.draft !== true : true,
		);
		return [...allBlogPosts].sort(comparePosts);
	};

	if (import.meta.env.PROD) {
		if (!cachedProdPosts) cachedProdPosts = load();
		return cachedProdPosts;
	}
	return load();
}

export async function getSortedPosts(): Promise<CollectionEntry<"posts">[]> {
	const raw = await getRawSortedPosts();
	const sorted = raw.map((post) => ({
		...post,
		data: {
			...post.data,
			nextSlug: "",
			nextTitle: "",
			prevSlug: "",
			prevTitle: "",
		},
	}));

	for (let i = 1; i < sorted.length; i++) {
		sorted[i].data.nextSlug = sorted[i - 1].id;
		sorted[i].data.nextTitle = sorted[i - 1].data.title;
	}
	for (let i = 0; i < sorted.length - 1; i++) {
		sorted[i].data.prevSlug = sorted[i + 1].id;
		sorted[i].data.prevTitle = sorted[i + 1].data.title;
	}

	return sorted;
}

export type PostForList = {
	id: string;
	data: CollectionEntry<"posts">["data"];
};

export async function getSortedPostsList(): Promise<PostForList[]> {
	const sorted = await getRawSortedPosts();
	return sorted.map((post) => ({ id: post.id, data: post.data }));
}

export type Tag = {
	name: string;
	count: number;
};

export function aggregateTags(
	posts: ReadonlyArray<{ data: { tags?: readonly string[] } }>,
): Tag[] {
	const countMap = new Map<string, number>();
	for (const post of posts) {
		for (const tag of post.data.tags ?? []) {
			countMap.set(tag, (countMap.get(tag) ?? 0) + 1);
		}
	}
	return [...countMap.entries()]
		.sort(
			([a], [b]) =>
				a.toLowerCase().localeCompare(b.toLowerCase()) ||
				(a < b ? -1 : a > b ? 1 : 0),
		)
		.map(([name, count]) => ({ name, count }));
}

export async function getTagList(): Promise<Tag[]> {
	const posts = await getRawSortedPosts();
	return aggregateTags(posts);
}

export type Category = {
	name: string;
	count: number;
	url: string;
};

export function aggregateCategories(
	posts: ReadonlyArray<{ data: { category?: string | null } }>,
	uncategorizedLabel: string = i18n(I18nKey.uncategorized),
): Category[] {
	const count = new Map<string, number>();
	for (const post of posts) {
		const raw = post.data.category;
		const key =
			raw === null || raw === undefined || String(raw).trim() === ""
				? uncategorizedLabel
				: String(raw).trim();
		count.set(key, (count.get(key) ?? 0) + 1);
	}

	const ret: Category[] = [];
	const used = new Set<string>();
	for (const c of POST_CATEGORIES) {
		used.add(c);
		ret.push({ name: c, count: count.get(c) ?? 0, url: getCategoryUrl(c) });
	}

	const extras = [...count.keys()]
		.filter((c) => !used.has(c))
		.sort(
			(a, b) =>
				(count.get(b) ?? 0) - (count.get(a) ?? 0) ||
				a.toLowerCase().localeCompare(b.toLowerCase()) ||
				(a < b ? -1 : a > b ? 1 : 0),
		);
	for (const c of extras) {
		ret.push({ name: c, count: count.get(c) ?? 0, url: getCategoryUrl(c) });
	}
	return ret;
}

export async function getCategoryList(): Promise<Category[]> {
	const posts = await getRawSortedPosts();
	return aggregateCategories(posts);
}

export function tokenizeTitle(title: string): Set<string> {
	const tokens = new Set<string>();
	for (const { segment, isWordLike } of titleSegmenter.segment(title)) {
		if (isWordLike) tokens.add(segment.toLowerCase());
	}
	return tokens;
}

export function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
	if (a.size === 0 && b.size === 0) return 0;
	let intersection = 0;
	for (const item of a) {
		if (b.has(item)) intersection++;
	}
	const union = a.size + b.size - intersection;
	return union === 0 ? 0 : intersection / union;
}

export function computeFreshnessScore(
	published: Date | string,
	nowMs: number,
): number {
	const pubMs = new Date(published).getTime();
	if (Number.isNaN(pubMs)) return 0;
	const days = Math.max(0, (nowMs - pubMs) / (1000 * 60 * 60 * 24));
	return 30 * Math.exp((-Math.LN2 * days) / 180);
}

export async function getRelatedPosts(
	currentPost: CollectionEntry<"posts">,
	maxCount = 5,
): Promise<PostForList[]> {
	if (maxCount <= 0) return [];
	const allPosts = await getRawSortedPosts();
	const candidates = allPosts.filter(
		(p) => p.id !== currentPost.id && !p.data.password,
	);

	const currentTags = new Set(currentPost.data.tags || []);
	const currentTokens = tokenizeTitle(currentPost.data.title);
	const currentCategory = currentPost.data.category || "";
	const now = Date.now();

	const scored = candidates.map((post) => {
		const tagMatchScore =
			jaccardSimilarity(currentTags, new Set(post.data.tags || [])) * 100;
		const titleSimilarityScore =
			jaccardSimilarity(currentTokens, tokenizeTitle(post.data.title)) * 100;
		const timeFreshnessScore = computeFreshnessScore(post.data.published, now);
		const categoryBonus =
			currentCategory && post.data.category === currentCategory ? 10 : 0;
		return {
			post,
			totalScore:
				tagMatchScore +
				titleSimilarityScore +
				timeFreshnessScore +
				categoryBonus,
			tagMatchScore,
			fallbackScore: timeFreshnessScore + categoryBonus,
		};
	});

	const byTotal = (
		a: (typeof scored)[number],
		b: (typeof scored)[number],
	): number =>
		b.totalScore - a.totalScore ||
		(a.post.id < b.post.id ? -1 : a.post.id > b.post.id ? 1 : 0);

	const withTagMatch = scored.filter((s) => s.tagMatchScore > 0).sort(byTotal);
	const result: PostForList[] = withTagMatch
		.slice(0, maxCount)
		.map((s) => ({ id: s.post.id, data: s.post.data }));

	if (result.length < maxCount) {
		const withoutTagMatch = scored
			.filter((s) => s.tagMatchScore === 0)
			.sort(
				(a, b) =>
					b.fallbackScore - a.fallbackScore ||
					(a.post.id < b.post.id ? -1 : a.post.id > b.post.id ? 1 : 0),
			);
		for (const s of withoutTagMatch) {
			if (result.length >= maxCount) break;
			result.push({ id: s.post.id, data: s.post.data });
		}
	}

	return result;
}

/**
 * 轻量纯文本字数/阅读时长/摘要计算（无需触发完整 Remark/Rehype/Mermaid/Shiki 渲染）
 */
export function getPostMetrics(body?: string): {
	words: number;
	minutes: number;
	excerpt: string;
} {
	if (!body) return { words: 0, minutes: 1, excerpt: "" };
	const stripped = body
		.replace(/```[\s\S]*?```/g, " ")
		.replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
		.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
		.replace(/<[^>]+>/g, " ")
		.replace(/`([^`]+)`/g, "$1");
	const rt = getReadingTime(stripped);

	let excerpt = "";
	for (const block of body.split(/\n\s*\n/)) {
		const trimmed = block.trim();
		if (
			!trimmed ||
			trimmed.startsWith("#") ||
			trimmed.startsWith("```") ||
			trimmed.startsWith(">") ||
			trimmed.startsWith("![") ||
			trimmed.startsWith("<") ||
			trimmed.startsWith("---")
		) {
			continue;
		}
		excerpt = trimmed
			.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
			.replace(/[*_`~]/g, "")
			.replace(/\s+/g, " ")
			.trim();
		if (excerpt) break;
	}

	return {
		words: rt.words,
		minutes: Math.max(1, Math.round(rt.minutes)),
		excerpt,
	};
}
