import { setMaxListeners } from "node:events";
import cloudflare from "@astrojs/cloudflare";
import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import svelte from "@astrojs/svelte";
import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import swup from "@swup/astro";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import expressiveCode from "astro-expressive-code";
import icon from "astro-icon";
import { pluginLanguageLogo } from "ec-lang-logo";
import { pluginCollapsible } from "expressive-code-collapsible";
import { pluginLanguageBadge } from "expressive-code-language-badge";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeCallouts from "rehype-callouts";
import rehypeCodeGroup from "rehype-code-group";
import rehypeSlug from "rehype-slug";
import remarkAdmonitionToBlockquoteCallout from "remark-admonition-to-blockquote-callout";
import remarkSectionize from "remark-sectionize";
import {
	expressiveCodeConfig,
	fontConfig,
	fontsList,
	mermaidConfig,
	siteConfig,
} from "./src/config";
import I18nKey from "./src/i18n/i18nKey";
import { i18n } from "./src/i18n/translation";
import { rehypeDiagramPanZoom } from "./src/plugins/rehype-diagram-panzoom.mjs";
import rehypeEmailProtection from "./src/plugins/rehype-email-protection.mjs";
import rehypeExternalLinks from "./src/plugins/rehype-external-links.mjs";
import rehypeFigure from "./src/plugins/rehype-figure.mjs";
import { rehypeMermaid } from "./src/plugins/rehype-mermaid.mjs";
import { remarkExcerpt } from "./src/plugins/remark-excerpt.js";
import { remarkMermaid } from "./src/plugins/remark-mermaid.js";
import { remarkReadingTime } from "./src/plugins/remark-reading-time.mjs";
import { collectUsedFontCssVars } from "./src/utils/fontHelper";

if (process.env.NODE_ENV === "development") {
	setMaxListeners(20);
}

const adapter = process.env.CF_WORKERS
	? cloudflare({
			prerenderEnvironment: "node",
		})
	: undefined;

// 精确声明实际使用的图标白名单，将 .astro/icon.d.ts 从 1.75 MB 缩减至 ~4 KB，
// 并由属性测试强制校验 src/ 中所有 <Icon> 引用均被覆盖。
export const ICON_INCLUDE = {
	"fa7-brands": [
		"alipay",
		"creative-commons",
		"creative-commons-pd",
		"creative-commons-zero",
		"github",
		"node-js",
		"osi",
		"weixin",
	],
	"fa7-regular": ["address-card", "copyright"],
	"fa7-solid": [
		"arrow-right",
		"arrow-rotate-left",
		"arrow-up-right-from-square",
		"chevron-left",
		"chevron-right",
		"envelope",
		"rss",
		"xmark",
	],
	"material-symbols": [
		"airwave-rounded",
		"archive",
		"arrow-back-rounded",
		"arrow-drop-down-rounded",
		"arrow-forward-rounded",
		"article",
		"article-outline",
		"auto-stories",
		"badge-outline",
		"book-2-outline-rounded",
		"border-outer-rounded",
		"brightness-auto-outline-rounded",
		"build-outline",
		"calendar-clock-outline",
		"calendar-month-rounded",
		"calendar-today-outline-rounded",
		"calendar-today-rounded",
		"chat",
		"chat-bubble-outline-rounded",
		"check",
		"check-circle",
		"chevron-left-rounded",
		"chevron-right-rounded",
		"close",
		"close-fullscreen-rounded",
		"cloud-outline",
		"computer-outline",
		"copyright-outline",
		"dark-mode-outline-rounded",
		"database",
		"deployed-code-outline",
		"download",
		"dynamic-feed-rounded",
		"edit-calendar-outline-rounded",
		"emoji-people-rounded",
		"error-outline",
		"expand-more-rounded",
		"favorite",
		"folder-off",
		"folder-open",
		"folder-open-rounded",
		"folder-outline",
		"format-list-bulleted",
		"format-quote-rounded",
		"forum-rounded",
		"full-coverage-outline-rounded",
		"gradient",
		"group",
		"help-outline",
		"hide-image-outline",
		"history-rounded",
		"home",
		"home-outline-rounded",
		"home-pin-outline",
		"hub-outline",
		"image-outline",
		"info",
		"info-outline",
		"keyboard-arrow-down-rounded",
		"keyboard-arrow-up-rounded",
		"label-outline",
		"language",
		"link",
		"link-2-rounded",
		"live-tv",
		"location-on-rounded",
		"menu-book",
		"menu-book-rounded",
		"menu-rounded",
		"more-horiz",
		"movie",
		"movie-filter",
		"music-note-rounded",
		"notes-rounded",
		"palette",
		"palette-outline",
		"pause-rounded",
		"person",
		"photo-library",
		"pinboard",
		"play-arrow-rounded",
		"push-pin",
		"radar",
		"recommend",
		"repeat-one-rounded",
		"repeat-rounded",
		"rocket-launch-outline",
		"rss-feed",
		"schedule",
		"schedule-outline-rounded",
		"search",
		"search-off",
		"search-rounded",
		"sentiment-sad",
		"settings",
		"share",
		"shuffle-rounded",
		"signpost",
		"skip-next-rounded",
		"skip-previous-rounded",
		"star",
		"tag-rounded",
		"text-ad-outline-rounded",
		"titlecase-rounded",
		"visibility-outline-rounded",
		"volume-off-rounded",
		"volume-up-rounded",
		"wallpaper",
		"wb-sunny-outline-rounded",
		"zoom-in-rounded",
	],
	mdi: ["clover", "playlist-music"],
	mingcute: ["comment-line", "heartbeat-line"],
	"simple-icons": ["afdian", "kofi", "pnpm"],
	"svg-spinners": ["ring-resize"],
};

export default defineConfig({
	site: siteConfig.site_url,
	base: "/",
	trailingSlash: "always",

	fonts: (() => {
		if (!fontConfig.enable) return [];
		const used = collectUsedFontCssVars(fontConfig);
		const providerMap = {
			google: fontProviders.google,
			fontsource: fontProviders.fontsource,
			local: fontProviders.local,
			bunny: fontProviders.bunny,
			fontshare: fontProviders.fontshare,
			npm: fontProviders.npm,
		};
		return fontsList
			.filter((f) => used.has(f.cssVariable))
			.map((f) => {
				const factory =
					typeof f.provider === "string"
						? providerMap[f.provider]
						: undefined;
				return { ...f, provider: factory ? factory() : f.provider };
			});
	})(),

	adapter,

	image: {
		layout: "none",
	},

	integrations: [
		swup({
			theme: false,
			animationClass: "transition-swup-",
			containers: [
				"#banner-overlay-container",
				"#banner-dim-container",
				"#swup-container",
				"#left-sidebar-dynamic",
				"#right-sidebar-dynamic",
				"#floating-toc-wrapper",
			],
			smoothScrolling: false,
			cache: true,
			preload: { hover: true, visible: false },
			accessibility: true,
			updateHead: true,
			updateBodyClass: false,
			globalInstance: true,
			resolveUrl: (url) => url,
			animateHistoryBrowsing: false,
			skipPopStateHandling: (event) => Boolean(event.state?.url?.includes("#")),
		}),
		icon({
			include: ICON_INCLUDE,
		}),
		expressiveCode({
			themes: [expressiveCodeConfig.darkTheme, expressiveCodeConfig.lightTheme],
			useDarkModeMediaQuery: false,
			themeCssSelector: (theme) => `[data-theme='${theme.name}']`,
			plugins: [
				...(expressiveCodeConfig.pluginLanguageBadge?.enable === true
					? [pluginLanguageBadge()]
					: []),
				...(expressiveCodeConfig.pluginLanguageLogo?.enable === true
					? [
							pluginLanguageLogo({
								color: expressiveCodeConfig.pluginLanguageLogo.color ?? "mono",
								excludedLangs:
									expressiveCodeConfig.pluginLanguageLogo.excludedLangs ?? [],
							}),
						]
					: []),
				pluginCollapsibleSections(),
				pluginLineNumbers(),
				...(expressiveCodeConfig.pluginCollapsible?.enable === true
					? [
							pluginCollapsible({
								lineThreshold:
									expressiveCodeConfig.pluginCollapsible.lineThreshold || 15,
								previewLines:
									expressiveCodeConfig.pluginCollapsible.previewLines || 8,
								defaultCollapsed:
									expressiveCodeConfig.pluginCollapsible.defaultCollapsed ??
									true,
								expandButtonText: i18n(I18nKey.codeCollapsibleShowMore),
								collapseButtonText: i18n(I18nKey.codeCollapsibleShowLess),
								expandedAnnouncement: i18n(I18nKey.codeCollapsibleExpanded),
								collapsedAnnouncement: i18n(I18nKey.codeCollapsibleCollapsed),
							}),
						]
					: []),
			],
			defaultProps: {
				wrap: false,
				overridesByLang: {
					shellsession: { showLineNumbers: false },
				},
			},
			styleOverrides: {
				borderRadius: "0.75rem",
				codeFontSize: "0.875rem",
				codeFontFamily:
					"var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
				codeLineHeight: "1.5rem",
				frames: {},
				textMarkers: { delHue: 0, insHue: 180, markHue: 250 },
				languageBadge: {
					fontSize: "0.75rem",
					fontWeight: "bold",
					borderRadius: "0.25rem",
					opacity: "1",
					borderWidth: "0px",
					borderColor: "transparent",
				},
			},
			frames: { showCopyToClipboardButton: true },
		}),
		svelte(),
		sitemap({
			filter: (page) => {
				const pathname = new URL(page).pathname;
				if (pathname === "/dynamic/" && !siteConfig.pages.dynamic) return false;
				if (pathname === "/sponsor/" && !siteConfig.pages.sponsor) return false;
				if (pathname === "/guestbook/" && !siteConfig.pages.guestbook)
					return false;
				if (pathname === "/reading/" && !siteConfig.pages.bangumi) return false;
				if (pathname === "/movies/" && !siteConfig.pages.anime) return false;
				return true;
			},
		}),
		mdx(),
	],

	markdown: {
		processor: unified({
			remarkPlugins: [
				...(siteConfig.post.rehypeCallouts.enablePythonMarkdownAdmonitions !==
				false
					? [remarkAdmonitionToBlockquoteCallout]
					: []),
				remarkReadingTime,
				remarkExcerpt,
				remarkSectionize,
				remarkMermaid,
			],
			rehypePlugins: [
				[rehypeCallouts, { theme: siteConfig.post.rehypeCallouts.theme }],
				rehypeSlug,
				rehypeCodeGroup,
				[rehypeMermaid, mermaidConfig],
				rehypeDiagramPanZoom,
				rehypeFigure,
				[rehypeExternalLinks, { siteUrl: siteConfig.site_url }],
				[rehypeEmailProtection, { method: "base64" }],
				[
					rehypeAutolinkHeadings,
					{
						behavior: "append",
						properties: { className: ["anchor"] },
						content: {
							type: "element",
							tagName: "span",
							properties: {
								className: ["anchor-icon"],
								"data-pagefind-ignore": true,
							},
							children: [{ type: "text", value: "#" }],
						},
					},
				],
			],
		}),
	},

	vite: {
		plugins: [tailwindcss()],
		server: {
			watch: {
				ignored: ["**/package/**", "**/Firefly-docs/**"],
			},
		},
		resolve: {
			alias: {
				"@rehype-callouts-theme": `rehype-callouts/theme/${siteConfig.post.rehypeCallouts.theme}`,
			},
		},
		build: {
			minify: "esbuild",
			esbuildOptions: {
				minify: true,
				drop: ["debugger"],
				pure: ["console.log", "console.debug"],
			},
			rollupOptions: {
				onwarn(warning, warn) {
					if (
						warning.message.includes("is dynamically imported by") &&
						warning.message.includes("but also statically imported by")
					) {
						return;
					}
					warn(warning);
				},
			},
			cssCodeSplit: true,
			cssMinify: "esbuild",
			assetsInlineLimit: 4096,
		},
	},
});
