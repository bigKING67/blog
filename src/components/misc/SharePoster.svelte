<script lang="ts">
import { onMount } from "svelte";
import Icon from "@/components/common/Icon.svelte";
import { siteConfig } from "@/config";
import { url as withBase } from "@/utils/url-utils";
import I18nKey from "../../i18n/i18nKey";
import { i18n } from "../../i18n/translation";

export let title: string;
export let author: string;
export let description = "";
export let pubDate: string;
export let coverImage: string | null = null;
export let coverImageSelector: string | null = null;
export let url: string;
export let siteTitle: string;
export let avatar: string | null = null;
export let avatarSelector: string | null = null;

let showModal = false;
let posterImage: string | null = null;
let copied = false;
let themeColor = "#558e88";
const headerTextColor = "#1f2937";

onMount(() => {
	const temp = document.createElement("div");
	temp.style.cssText = "color:var(--primary);display:none";
	document.body.appendChild(temp);
	const computed = getComputedStyle(temp).color;
	temp.remove();
	if (computed) themeColor = computed;
});

function loadImage(src: string): Promise<HTMLImageElement | null> {
	return new Promise((resolve) => {
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.onload = () => resolve(img);
		img.onerror = () => {
			if (src.includes("images.weserv.nl") || src.startsWith("data:")) {
				resolve(null);
				return;
			}
			const proxy = new Image();
			proxy.crossOrigin = "anonymous";
			proxy.onload = () => resolve(proxy);
			proxy.onerror = () => resolve(null);
			proxy.src = `https://images.weserv.nl/?url=${encodeURIComponent(src)}&output=png`;
		};
		img.src = src;
	});
}

function resolveImg(
	src: string | null,
	selector: string | null,
): string | null {
	if (!selector) return src;
	const el = document.querySelector<HTMLImageElement>(selector);
	return el?.currentSrc || el?.src || src;
}

function resolveSiteLogo(color: string, size: number): string | null {
	const logo = siteConfig.navbar.logo;
	if (!logo?.value) return null;
	if (logo.type === "icon") {
		const svg = document.querySelector<SVGSVGElement>(
			"#navbar svg.navbar-logo",
		);
		if (!svg) return null;
		const clone = svg.cloneNode(true) as SVGSVGElement;
		clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
		clone.setAttribute("width", String(size));
		clone.setAttribute("height", String(size));
		clone.removeAttribute("class");
		clone.setAttribute("style", `color:${color}`);
		return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(clone))}`;
	}
	const navImg =
		document.querySelector<HTMLImageElement>(
			'#navbar img.navbar-logo[data-logo-theme="light"]',
		) ?? document.querySelector<HTMLImageElement>("#navbar img.navbar-logo");
	if (navImg?.currentSrc || navImg?.src) return navImg.currentSrc || navImg.src;
	if (logo.type === "url") return logo.value;
	return logo.value.startsWith("/") || logo.value.startsWith("http")
		? withBase(logo.value)
		: null;
}

function wrapLines(
	ctx: CanvasRenderingContext2D,
	text: string,
	maxW: number,
): string[] {
	const lines: string[] = [];
	let cur = "";
	for (const ch of text) {
		if (ctx.measureText(cur + ch).width < maxW) cur += ch;
		else {
			if (cur) lines.push(cur);
			cur = ch;
		}
	}
	if (cur) lines.push(cur);
	return lines;
}

function fitText(
	ctx: CanvasRenderingContext2D,
	text: string,
	maxW: number,
): string {
	if (ctx.measureText(text).width <= maxW) return text;
	const chars = Array.from(text);
	while (
		chars.length > 0 &&
		ctx.measureText(`${chars.join("")}...`).width > maxW
	)
		chars.pop();
	return chars.length ? `${chars.join("")}...` : "...";
}

function roundRect(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	w: number,
	h: number,
	r: number,
) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.lineTo(x + w - r, y);
	ctx.quadraticCurveTo(x + w, y, x + w, y + r);
	ctx.lineTo(x + w, y + h - r);
	ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
	ctx.lineTo(x + r, y + h);
	ctx.quadraticCurveTo(x, y + h, x, y + h - r);
	ctx.lineTo(x, y + r);
	ctx.quadraticCurveTo(x, y, x + r, y);
	ctx.closePath();
}

async function generatePoster() {
	showModal = true;
	if (posterImage) return;
	try {
		const s = 2;
		const W = 425 * s;
		const pad = 24 * s;
		const logoBox = 22 * s;
		const QRCode = (await import("qrcode")).default;
		const qrUrl = await QRCode.toDataURL(url, {
			margin: 1,
			width: 100 * s,
			color: { dark: "#000000", light: "#ffffff" },
		});
		const rCover = resolveImg(coverImage, coverImageSelector);
		const rAvatar = resolveImg(avatar, avatarSelector);
		const rLogo = resolveSiteLogo(headerTextColor, logoBox);
		const [qrImg, coverImg, avatarImg, logoImg] = await Promise.all([
			loadImage(qrUrl),
			rCover ? loadImage(rCover) : Promise.resolve(null),
			rAvatar ? loadImage(rAvatar) : Promise.resolve(null),
			rLogo ? loadImage(rLogo) : Promise.resolve(null),
		]);

		const canvas = document.createElement("canvas");
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		canvas.width = W;
		canvas.height = 1000 * s;

		const contentW = W - pad * 2;
		const coverH = (coverImg ? 200 : 64) * s;
		ctx.font = `700 ${24 * s}px 'Roboto', sans-serif`;
		const titleLines = wrapLines(ctx, title, contentW);
		const titleLH = 30 * s;
		let descLines: string[] = [];
		if (description) {
			ctx.font = `${14 * s}px 'Roboto', sans-serif`;
			descLines = wrapLines(ctx, description, contentW - 16 * s).slice(0, 6);
		}
		const descH = descLines.length * 25 * s;
		canvas.height =
			coverH +
			pad +
			titleLines.length * titleLH +
			16 * s +
			(descH || 8 * s) +
			108 * s;

		ctx.fillStyle = "#ffffff";
		ctx.fillRect(0, 0, W, canvas.height);

		ctx.save();
		ctx.globalAlpha = 0.1;
		ctx.fillStyle = themeColor;
		ctx.beginPath();
		ctx.arc(W - 25 * s, 25 * s, 75 * s, 0, Math.PI * 2);
		ctx.fill();
		ctx.beginPath();
		ctx.arc(10 * s, canvas.height - 10 * s, 50 * s, 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();

		if (coverImg) {
			const iR = coverImg.width / coverImg.height;
			const tR = W / coverH;
			const sW = iR > tR ? coverImg.height * tR : coverImg.width;
			const sH = iR > tR ? coverImg.height : coverImg.width / tR;
			ctx.drawImage(
				coverImg,
				(coverImg.width - sW) / 2,
				(coverImg.height - sH) / 2,
				sW,
				sH,
				0,
				0,
				W,
				coverH,
			);
		} else {
			ctx.save();
			ctx.fillStyle = themeColor;
			ctx.globalAlpha = 0.2;
			ctx.fillRect(0, 0, W, coverH);
			ctx.restore();
		}

		const headerH = (coverImg ? 44 : 64) * s;
		const headerCY = headerH / 2;
		const d = new Date(pubDate);
		const dateText = Number.isNaN(d.getTime())
			? ""
			: `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;

		ctx.fillStyle = "rgba(255, 255, 255, 0.76)";
		ctx.fillRect(0, 0, W, headerH);
		ctx.textBaseline = "middle";
		ctx.textAlign = "right";
		ctx.fillStyle = "rgba(31, 41, 55, 0.68)";
		ctx.font = `${11 * s}px 'Roboto', sans-serif`;
		const dateW = dateText ? ctx.measureText(dateText).width : 0;
		if (dateText) ctx.fillText(dateText, W - pad, headerCY);

		ctx.textAlign = "left";
		ctx.fillStyle = headerTextColor;
		ctx.font = `700 ${16 * s}px 'Roboto', sans-serif`;
		let logoW = 0;
		let logoH = 0;
		if (logoImg) {
			const r =
				logoImg.width && logoImg.height ? logoImg.width / logoImg.height : 1;
			logoW = r >= 1 ? logoBox : logoBox * r;
			logoH = r >= 1 ? logoBox / r : logoBox;
		}
		const titleX = logoImg ? pad + logoW + 8 * s : pad;
		const siteText = fitText(
			ctx,
			siteTitle,
			contentW - (titleX - pad) - (dateW ? dateW + 16 * s : 0),
		);
		if (logoImg) {
			const m = ctx.measureText(siteText);
			const cy =
				Number.isFinite(m.actualBoundingBoxAscent) &&
				Number.isFinite(m.actualBoundingBoxDescent)
					? headerCY +
						(m.actualBoundingBoxDescent - m.actualBoundingBoxAscent) / 2
					: headerCY;
			ctx.drawImage(logoImg, pad, cy - logoH / 2, logoW, logoH);
		}
		ctx.fillText(siteText, titleX, headerCY);

		let y = coverH + pad;
		ctx.textBaseline = "top";
		ctx.font = `700 ${24 * s}px 'Roboto', sans-serif`;
		ctx.fillStyle = "#111827";
		for (const line of titleLines) {
			ctx.fillText(line, pad, y);
			y += titleLH;
		}
		y += 10 * s;

		if (descLines.length) {
			ctx.fillStyle = "#e5e7eb";
			roundRect(ctx, pad, y - 8 * s, 4 * s, descH + 8 * s, 2 * s);
			ctx.fill();
			ctx.font = `${14 * s}px 'Roboto', sans-serif`;
			ctx.fillStyle = "#4b5563";
			for (const line of descLines) {
				ctx.fillText(line, pad + 16 * s, y);
				y += 25 * s;
			}
		} else {
			y += 8 * s;
		}

		y += 8 * s;
		ctx.beginPath();
		ctx.strokeStyle = "#f3f4f6";
		ctx.lineWidth = s;
		ctx.moveTo(pad, y);
		ctx.lineTo(W - pad, y);
		ctx.stroke();
		y += 8 * s;

		const qrSize = 64 * s;
		const qrX = W - pad - qrSize;
		const authorY = y + 8 * s;
		if (avatarImg) {
			const aSize = 64 * s;
			ctx.save();
			ctx.beginPath();
			ctx.arc(pad + aSize / 2, authorY + aSize / 2, aSize / 2, 0, Math.PI * 2);
			ctx.clip();
			ctx.drawImage(avatarImg, pad, authorY, aSize, aSize);
			ctx.restore();
			ctx.beginPath();
			ctx.arc(pad + aSize / 2, authorY + aSize / 2, aSize / 2, 0, Math.PI * 2);
			ctx.strokeStyle = "#ffffff";
			ctx.lineWidth = 2 * s;
			ctx.stroke();
		}

		const authorX = pad + (rAvatar ? 80 * s : 0);
		const cy = authorY + 32 * s;
		ctx.fillStyle = "#9ca3af";
		ctx.font = `${12 * s}px 'Roboto', sans-serif`;
		ctx.fillText(i18n(I18nKey.author), authorX, cy - 20 * s);
		ctx.fillStyle = "#1f2937";
		ctx.font = `700 ${20 * s}px 'Roboto', sans-serif`;
		ctx.fillText(
			fitText(ctx, author, qrX - 24 * s - authorX),
			authorX,
			cy + 4 * s,
		);

		ctx.fillStyle = "#ffffff";
		ctx.shadowColor = "rgba(0, 0, 0, 0.05)";
		ctx.shadowBlur = 4 * s;
		ctx.shadowOffsetY = 2 * s;
		roundRect(ctx, qrX, y, qrSize, qrSize, 4 * s);
		ctx.fill();
		ctx.shadowColor = "transparent";
		if (qrImg) ctx.drawImage(qrImg, qrX + 4 * s, y + 4 * s, 56 * s, 56 * s);

		ctx.textAlign = "center";
		ctx.fillStyle = "#9ca3af";
		ctx.font = `${10 * s}px 'Roboto', sans-serif`;
		ctx.fillText(
			fitText(ctx, i18n(I18nKey.scanToRead), qrSize),
			qrX + qrSize / 2,
			y + qrSize + 6 * s,
		);
		posterImage = canvas.toDataURL("image/png");
	} catch (error) {
		console.error("Failed to generate poster:", error);
	}
}

function downloadPoster() {
	if (!posterImage) return;
	const a = document.createElement("a");
	a.href = posterImage;
	a.download = `poster-${title.replace(/\s+/g, "-")}.png`;
	a.click();
}

function copyLink() {
	navigator.clipboard.writeText(url);
	copied = true;
	setTimeout(() => {
		copied = false;
	}, 2000);
}

function portal(node: HTMLElement) {
	document.body.appendChild(node);
	return { destroy: () => node.remove() };
}
</script>

<button
  class="btn-regular rounded-lg h-12 px-6 gap-2 hover:scale-105 active:scale-95 whitespace-nowrap"
  on:click={generatePoster}
  aria-label="Generate Share Poster"
>
  <Icon icon="material-symbols:share" />
  <span>{i18n(I18nKey.shareArticle)}</span>
</button>

{#if showModal}
  <!-- svelte-ignore a11y-click-events-have-key-events -->
  <!-- svelte-ignore a11y-no-static-element-interactions -->
  <div use:portal class="fixed inset-0 z-9999 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 transition-opacity" on:click={() => { showModal = false; }}>
    <div class="bg-white dark:bg-gray-800 rounded-2xl max-w-[440px] w-full max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl" on:click={(e) => e.stopPropagation()}>
      <div class="p-6 flex justify-center bg-gray-50 dark:bg-gray-900 min-h-[200px] items-center">
        {#if posterImage}
          <img src={posterImage} alt="Poster" class="max-w-full h-auto shadow-lg rounded-lg" />
        {:else}
          <div class="flex flex-col items-center gap-3">
            <div class="w-8 h-8 border-2 border-gray-200 rounded-full animate-spin" style="border-top-color: {themeColor}"></div>
            <span class="text-sm text-gray-500">{i18n(I18nKey.generatingPoster)}</span>
          </div>
        {/if}
      </div>
      <div class="p-4 border-t border-gray-100 dark:border-gray-700 grid grid-cols-2 gap-3">
        <button class="py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2" on:click={copyLink}>
          <Icon icon={copied ? "material-symbols:check" : "material-symbols:link"} />
          <span>{i18n(copied ? I18nKey.copied : I18nKey.copyLink)}</span>
        </button>
        <button class="py-3 text-white rounded-xl font-medium active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-90" style="background-color: {themeColor};" on:click={downloadPoster} disabled={!posterImage}>
          <Icon icon="material-symbols:download" />
          {i18n(I18nKey.savePoster)}
        </button>
      </div>
    </div>
  </div>
{/if}
