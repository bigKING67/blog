import I18nKey from "@/i18n/i18nKey";
import { i18n } from "@/i18n/translation";
import {
	computeTocItems,
	renderTocItemHTML,
	type TocInput,
} from "@/utils/toc-shared";

export interface TOCConfig {
	contentId: string;
	indicatorId: string;
	maxLevel?: number;
	scrollOffset?: number;
}

export class TOCManager {
	private tocItems: HTMLElement[] = [];
	private observer: IntersectionObserver | null = null;
	private maxLevel: number;
	private scrollTimeout: number | null = null;
	private contentId: string;
	private indicatorId: string;
	private scrollOffset: number;
	private boundContainer: HTMLElement | null = null;
	private readonly onContainerClick = (event: Event): void => {
		const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(
			'a[href^="#"]',
		);
		if (!link) return;
		event.preventDefault();
		const id = decodeURIComponent(link.getAttribute("href")?.slice(1) || "");
		const el = document.getElementById(id);
		if (!el) return;
		window.scrollTo({
			top: el.getBoundingClientRect().top + window.scrollY - this.scrollOffset,
			behavior: "smooth",
		});
	};

	constructor(config: TOCConfig) {
		this.contentId = config.contentId;
		this.indicatorId = config.indicatorId;
		this.maxLevel = config.maxLevel || 3;
		this.scrollOffset = config.scrollOffset || 80;
	}

	private getAllHeadings(): HTMLElement[] {
		const container =
			document.querySelector(".custom-md") ||
			document.querySelector(".prose") ||
			document.querySelector(".markdown-content");
		return container
			? Array.from(container.querySelectorAll("h1, h2, h3, h4, h5, h6"))
			: [];
	}

	private domHeadingsToInputs(headings: HTMLElement[]): TocInput[] {
		return headings.map((heading) => {
			const depth = Number.parseInt(heading.tagName.charAt(1), 10);
			const clone = heading.cloneNode(true) as HTMLElement;
			for (const el of clone.querySelectorAll("script, style")) el.remove();
			let text = (clone.textContent || "").replace(/#+\s*$/, "").trim();
			if (!text) {
				const raw = heading.getAttribute("data-subtitles");
				if (raw) {
					try {
						const parsed = JSON.parse(raw);
						text = Array.isArray(parsed) ? parsed[0] : parsed;
					} catch {}
				}
			}
			return { depth, slug: heading.id, text };
		});
	}

	public generateTOCHTML(): string {
		const empty = `<div class="text-center py-8 text-gray-500 dark:text-gray-400"><p>${i18n(I18nKey.tocEmpty)}</p></div>`;
		const headings = this.getAllHeadings();
		if (headings.length === 0) return empty;
		const items = computeTocItems(this.domHeadingsToInputs(headings), {
			maxLevel: this.maxLevel,
		});
		if (items.length === 0) return empty;
		return `${items.map(renderTocItemHTML).join("")}<div id="${this.indicatorId}" style="opacity: 0;" class="toc-active-indicator"></div>`;
	}

	public updateTOCContent(): void {
		const tocContent = document.getElementById(this.contentId);
		if (!tocContent) return;
		tocContent.innerHTML = this.generateTOCHTML();
		this.tocItems = Array.from(tocContent.querySelectorAll<HTMLElement>("a"));
	}

	private getVisibleHeadingIds(): string[] {
		const headings = this.getAllHeadings();
		const visible: string[] = [];
		let closestId: string | null = null;
		let minDist = Number.POSITIVE_INFINITY;

		for (const h of headings) {
			if (!h.id) continue;
			const rect = h.getBoundingClientRect();
			if (rect.top < window.innerHeight && rect.bottom > 0) {
				visible.push(h.id);
			}
			const dist = Math.abs(rect.top);
			if (dist < minDist) {
				minDist = dist;
				closestId = h.id;
			}
		}
		if (visible.length === 0 && closestId) visible.push(closestId);
		return visible;
	}

	public updateActiveState(): void {
		if (this.tocItems.length === 0) return;
		const visibleSet = new Set(this.getVisibleHeadingIds());
		const activeItems: HTMLElement[] = [];
		for (const item of this.tocItems) {
			const isActive = Boolean(
				item.dataset.headingId && visibleSet.has(item.dataset.headingId),
			);
			item.classList.toggle("visible", isActive);
			if (isActive) activeItems.push(item);
		}
		this.updateActiveIndicator(activeItems);
	}

	private updateActiveIndicator(activeItems: HTMLElement[]): void {
		const indicator = document.getElementById(this.indicatorId);
		const tocContent = document.getElementById(this.contentId);
		if (!indicator || !tocContent) return;
		if (activeItems.length === 0) {
			indicator.style.opacity = "0";
			return;
		}
		const contentRect = tocContent.getBoundingClientRect();
		const firstRect = activeItems[0].getBoundingClientRect();
		const lastRect =
			activeItems[activeItems.length - 1].getBoundingClientRect();
		indicator.style.top = `${firstRect.top - contentRect.top}px`;
		indicator.style.height = `${lastRect.bottom - firstRect.top}px`;
		indicator.style.opacity = "1";
		this.scrollToActiveItem(activeItems[0]);
	}

	private scrollToActiveItem(activeItem: HTMLElement): void {
		const tocContainer = document
			.getElementById(this.contentId)
			?.closest(".toc-scroll-container");
		if (!tocContainer) return;
		if (this.scrollTimeout) clearTimeout(this.scrollTimeout);
		this.scrollTimeout = window.setTimeout(() => {
			const cRect = tocContainer.getBoundingClientRect();
			const iRect = activeItem.getBoundingClientRect();
			if (iRect.top < cRect.top || iRect.bottom > cRect.bottom) {
				tocContainer.scrollTo({
					top:
						activeItem.offsetTop -
						tocContainer.clientHeight / 2 +
						activeItem.clientHeight / 2,
					behavior: "smooth",
				});
			}
		}, 100);
	}

	public setupObserver(): void {
		this.observer?.disconnect();
		const headings = this.getAllHeadings().filter((h) => h.id);
		if (headings.length === 0) return;
		this.observer = new IntersectionObserver(() => this.updateActiveState(), {
			threshold: 0,
		});
		for (const h of headings) this.observer.observe(h);
	}

	public bindClickEvents(): void {
		const tocContent = document.getElementById(this.contentId);
		if (!tocContent || this.boundContainer === tocContent) return;
		this.boundContainer?.removeEventListener("click", this.onContainerClick);
		tocContent.addEventListener("click", this.onContainerClick);
		this.boundContainer = tocContent;
	}

	public cleanup(): void {
		this.observer?.disconnect();
		this.observer = null;
		if (this.scrollTimeout) {
			clearTimeout(this.scrollTimeout);
			this.scrollTimeout = null;
		}
		this.boundContainer?.removeEventListener("click", this.onContainerClick);
		this.boundContainer = null;
	}

	public render(): void {
		this.updateTOCContent();
		this.bindClickEvents();
		this.setupObserver();
		this.updateActiveState();
	}

	public attach(): void {
		const tocContent = document.getElementById(this.contentId);
		if (!tocContent) return;
		const anchors = Array.from(tocContent.querySelectorAll<HTMLElement>("a"));
		const expected = computeTocItems(
			this.domHeadingsToInputs(this.getAllHeadings()),
			{ maxLevel: this.maxLevel },
		);
		const matches =
			anchors.length > 0 &&
			expected.length === anchors.length &&
			expected.every(
				(item, i) => anchors[i].dataset.headingId === item.headingId,
			);
		if (!matches) {
			this.render();
			return;
		}
		this.tocItems = anchors;
		this.bindClickEvents();
		this.setupObserver();
		this.updateActiveState();
	}

	public init(): void {
		this.render();
	}
}

export function isPostPage(): boolean {
	return window.location.pathname.includes("/posts/");
}
