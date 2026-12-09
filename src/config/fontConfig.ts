import type { FontDefinition, FontSelectionConfig } from "@/types/fontConfig";

// 仅保留站点实际使用的字重与 latin 子集，去掉冗余 cyrillic 与未使用字重：
// 从 22 个字体文件 / 44 条 @font-face 精简到 4 个文件 / 4 条 @font-face。
export const fontsList: FontDefinition[] = [
	{
		name: "Zen Maru Gothic",
		cssVariable: "--font-zen-maru-gothic",
		provider: "fontsource",
		weights: ["700"],
		styles: ["normal"],
		subsets: ["latin"],
		fallbacks: ["sans-serif"],
	},
	{
		name: "Inter",
		cssVariable: "--font-inter",
		provider: "fontsource",
		weights: ["400"],
		styles: ["normal"],
		subsets: ["latin"],
		fallbacks: ["sans-serif"],
	},
	{
		name: "JetBrains Mono",
		cssVariable: "--font-jetbrains-mono",
		provider: "fontsource",
		weights: ["400", "700"],
		styles: ["normal"],
		subsets: ["latin"],
		fallbacks: [
			"ui-monospace",
			"SFMono-Regular",
			"Menlo",
			"Monaco",
			"Consolas",
			"Liberation Mono",
			"Courier New",
			"monospace",
		],
	},
];

export const fontConfig: FontSelectionConfig = {
	enable: true,
	selected: ["system"],
	bannerTitleFont: "--font-zen-maru-gothic",
	bannerSubtitleFont: "--font-inter",
	navbarTitleFont: "",
	codeFont: "--font-jetbrains-mono",
	subsetFonts: {},
};
