import { siteConfig } from "../config";

const LOCALE_MAP: Record<string, string> = {
	zh_CN: "zh-CN",
	zh_TW: "zh-TW",
	en: "en-US",
	ja: "ja-JP",
	ko: "ko-KR",
	ru: "ru-RU",
};

const formatterCache = new Map<string, Intl.DateTimeFormat>();

function getFormatter(
	locale: string,
	options: Intl.DateTimeFormatOptions,
): Intl.DateTimeFormat {
	const key = `${locale}|${JSON.stringify(options)}`;
	let fmt = formatterCache.get(key);
	if (!fmt) {
		fmt = new Intl.DateTimeFormat(locale, options);
		formatterCache.set(key, fmt);
	}
	return fmt;
}

function toDate(dateInput: Date | string): Date {
	return typeof dateInput === "string" ? new Date(dateInput) : dateInput;
}

function extractParts(
	fmt: Intl.DateTimeFormat,
	date: Date,
): Record<string, string> {
	const map: Record<string, string> = Object.create(null);
	for (const p of fmt.formatToParts(date)) {
		map[p.type] = p.value;
	}
	return map;
}

export function formatDateToYYYYMMDD(date: Date, timezone?: string): string {
	if (Number.isNaN(date.getTime())) return "";
	const tz = timezone ?? siteConfig.timezone;
	if (!tz) return date.toISOString().substring(0, 10);
	try {
		const p = extractParts(
			getFormatter("en-CA", {
				timeZone: tz,
				year: "numeric",
				month: "2-digit",
				day: "2-digit",
			}),
			date,
		);
		return `${p.year}-${p.month}-${p.day}`;
	} catch {
		return date.toISOString().substring(0, 10);
	}
}

export function formatDateI18n(
	dateInput: Date | string,
	includeTime?: boolean,
): string {
	const date = toDate(dateInput);
	if (Number.isNaN(date.getTime())) return "";
	const locale = LOCALE_MAP[siteConfig.lang || "zh_CN"] || "zh-CN";
	const options: Intl.DateTimeFormatOptions = {
		year: "numeric",
		month: "long",
		day: "numeric",
		...(includeTime
			? { hour: "2-digit", minute: "2-digit", second: "2-digit" }
			: {}),
		...(siteConfig.timezone ? { timeZone: siteConfig.timezone } : {}),
	};
	return getFormatter(locale, options).format(date);
}

export function formatDateI18nWithTime(dateInput: Date | string): string {
	return formatDateI18n(dateInput, true);
}

export function formatDynamicDate(dateInput: Date | string): string {
	const date = toDate(dateInput);
	if (Number.isNaN(date.getTime())) return "";
	const p = extractParts(
		getFormatter("en-CA", {
			timeZone: "UTC",
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hourCycle: "h23",
		}),
		date,
	);
	return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}:${p.second}`;
}

export function formatTimezoneOffset(
	timezone: string,
	dateInput: Date | string,
): string {
	const date = toDate(dateInput);
	if (Number.isNaN(date.getTime())) return "UTC";
	try {
		const name = extractParts(
			getFormatter("en-US", {
				timeZone: timezone,
				timeZoneName: "longOffset",
			}),
			date,
		).timeZoneName;
		if (!name || name === "GMT") return "UTC";
		return name
			.replace("GMT", "UTC")
			.replace(/([+-])0(\d)/, "$1$2")
			.replace(":00", "");
	} catch {
		return "UTC";
	}
}

export function formatDateTimeToYYYYMMDDHHmm(
	dateInput: Date | string,
	timezone?: string,
): string {
	const date = toDate(dateInput);
	if (Number.isNaN(date.getTime())) return "";
	const tz = timezone ?? siteConfig.timezone;
	const options: Intl.DateTimeFormatOptions = {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23",
		...(tz ? { timeZone: tz } : {}),
	};
	try {
		const p = extractParts(getFormatter("en-CA", options), date);
		return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
	} catch {
		const p = extractParts(
			getFormatter("en-CA", { ...options, timeZone: "UTC" }),
			date,
		);
		return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
	}
}
