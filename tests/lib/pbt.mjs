import assert from "node:assert/strict";

/** Deterministic Mulberry32 PRNG */
export function createRng(seed = 0x672026) {
	let a = seed >>> 0;
	const next = () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
	return {
		next,
		int(min, max) {
			return min + Math.floor(next() * (max - min + 1));
		},
		pick(arr) {
			return arr[Math.floor(next() * arr.length)];
		},
	};
}

function shrinkValue(val) {
	const out = [];
	if (typeof val === "number") {
		if (!Number.isFinite(val)) return [0, 1, -1];
		if (val === 0) return [];
		out.push(0);
		if (val < 0) out.push(-val);
		const half = Number.isInteger(val) ? Math.trunc(val / 2) : val / 2;
		if (half !== val && half !== 0) out.push(half);
		if (Number.isInteger(val) && Math.abs(val) > 1) {
			out.push(val > 0 ? val - 1 : val + 1);
		}
		return out;
	}
	if (typeof val === "string") {
		if (val.length === 0) return [];
		out.push("");
		if (val.length > 1) {
			out.push(val.slice(0, Math.floor(val.length / 2)));
			out.push(val.slice(Math.floor(val.length / 2)));
			for (let i = 0; i < Math.min(val.length, 8); i++) {
				out.push(val.slice(0, i) + val.slice(i + 1));
			}
		}
		return out;
	}
	if (Array.isArray(val)) {
		if (val.length === 0) return [];
		out.push([]);
		if (val.length > 1) {
			out.push(val.slice(0, Math.floor(val.length / 2)));
			out.push(val.slice(Math.floor(val.length / 2)));
			for (let i = 0; i < Math.min(val.length, 8); i++) {
				out.push([...val.slice(0, i), ...val.slice(i + 1)]);
			}
		}
		for (let i = 0; i < Math.min(val.length, 4); i++) {
			for (const s of shrinkValue(val[i]).slice(0, 2)) {
				const copy = val.slice();
				copy[i] = s;
				out.push(copy);
			}
		}
		return out;
	}
	if (val && typeof val === "object" && !(val instanceof Date)) {
		for (const key of Object.keys(val)) {
			for (const s of shrinkValue(val[key]).slice(0, 2)) {
				out.push({ ...val, [key]: s });
			}
		}
		return out;
	}
	return out;
}

function runPredicate(predicate, value) {
	try {
		const res = predicate(value);
		if (res === false) return { ok: false, error: new Error("Property returned false") };
		return { ok: true };
	} catch (error) {
		return { ok: false, error };
	}
}

/**
 * Property-based testing driver with deterministic PRNG and automatic shrinking.
 */
export function forAll(generator, predicate, { trials = 200, seed = 0x672026 } = {}) {
	const rng = createRng(seed);
	for (let i = 0; i < trials; i++) {
		const sample = generator(rng, i);
		const check = runPredicate(predicate, sample);
		if (!check.ok) {
			let best = sample;
			let bestError = check.error;
			let shrinks = 0;
			for (let depth = 0; depth < 24; depth++) {
				let improved = false;
				for (const candidate of shrinkValue(best)) {
					const sub = runPredicate(predicate, candidate);
					if (!sub.ok) {
						best = candidate;
						bestError = sub.error;
						shrinks++;
						improved = true;
						break;
					}
				}
				if (!improved) break;
			}
			const pretty = (() => {
				try {
					return JSON.stringify(best);
				} catch {
					return String(best);
				}
			})();
			assert.fail(
				`Property falsified on trial ${i + 1}/${trials} (seed=0x${seed.toString(16)}, shrinks=${shrinks})\n` +
					`Counterexample: ${pretty}\n` +
					`Cause: ${bestError instanceof Error ? bestError.message : String(bestError)}`,
			);
		}
	}
	return { trials, seed };
}

/** Exhaustive proof over a finite domain. */
export function forAllExhaustive(domain, predicate) {
	let checked = 0;
	for (const value of domain) {
		const res = runPredicate(predicate, value);
		if (!res.ok) {
			assert.fail(
				`Exhaustive invariant falsified on case #${checked + 1}: ${JSON.stringify(value)}\n` +
					`Cause: ${res.error instanceof Error ? res.error.message : String(res.error)}`,
			);
		}
		checked++;
	}
	return { checked };
}

const ASCII_ALPHABET =
	"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_./:?#&=+%@!*()[]{}<>\"'\\ \t";
const SAFE_SEGMENT = "abcdefghijklmnopqrstuvwxyz0123456789-_";
const HEX_CHARS = "0123456789abcdef";
const UNICODE_POOL = [
	"a", "Z", "0", "-", "_", "/", ".", "?", "#", "&", "<", ">", "\"", "'",
	"中文", "技术", "博客", "🚀", "é", "Ω", "日本語", " ", "%20", "toString",
	"constructor", "__proto__", "hasOwnProperty", "valueOf",
];

export const gen = {
	constant: (v) => () => v,
	bool: () => (rng) => rng.next() < 0.5,
	int: (min = -1000, max = 1000) => (rng) => rng.int(min, max),
	float: (min = -1000, max = 1000, { specials = true } = {}) => (rng) => {
		if (specials && rng.next() < 0.12) {
			return rng.pick([Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, -0, 0]);
		}
		return min + rng.next() * (max - min);
	},
	oneOf: (items) => (rng) => rng.pick(items),
	oneOfGen: (gens) => (rng, i) => rng.pick(gens)(rng, i),
	string: ({ min = 0, max = 24, alphabet = ASCII_ALPHABET } = {}) => (rng) => {
		const len = rng.int(min, max);
		let s = "";
		for (let i = 0; i < len; i++) s += alphabet[rng.int(0, alphabet.length - 1)];
		return s;
	},
	unicodeString: ({ min = 0, max = 10 } = {}) => (rng) => {
		const len = rng.int(min, max);
		let s = "";
		for (let i = 0; i < len; i++) s += rng.pick(UNICODE_POOL);
		return s;
	},
	hex: (len) => (rng) => {
		let s = "";
		for (let i = 0; i < len; i++) s += HEX_CHARS[rng.int(0, 15)];
		return s;
	},
	array: (itemGen, { min = 0, max = 12 } = {}) => (rng, i) => {
		const len = rng.int(min, max);
		const arr = [];
		for (let k = 0; k < len; k++) arr.push(itemGen(rng, i));
		return arr;
	},
	record: (shape) => (rng, i) => {
		const out = {};
		for (const [k, g] of Object.entries(shape)) out[k] = g(rng, i);
		return out;
	},
	tuple: (...gens) => (rng, i) => gens.map((g) => g(rng, i)),
	map: (g, fn) => (rng, i) => fn(g(rng, i)),
	hostname: () => (rng) => {
		const parts = rng.int(1, 4);
		const segs = [];
		for (let i = 0; i < parts; i++) {
			const len = rng.int(1, 8);
			let seg = "";
			for (let j = 0; j < len; j++) seg += SAFE_SEGMENT[rng.int(0, 35)];
			segs.push(seg);
		}
		return segs.join(".");
	},
	globPattern: () => (rng) => {
		const tokens = [
			"*", "**", ".", "a", "b", "cdn", "hdslb", "com", "net",
			"+", "?", "(", ")", "[", "]", "^", "$", "{", "}", "\\", "|",
		];
		const len = rng.int(0, 12);
		let s = "";
		for (let i = 0; i < len; i++) s += rng.pick(tokens);
		return s;
	},
	pathname: () => (rng) => {
		const parts = rng.int(0, 4);
		const segs = [];
		for (let i = 0; i < parts; i++) {
			segs.push(rng.pick(["", "posts", "archive", "tags", "resume", "中文", "A-B_1", "foo.md"]));
		}
		const prefix = rng.pick(["", "/", "//"]);
		const suffix = rng.pick(["", "/", "//", "?tag=a&category=b", "#section-1", "?x=1#top"]);
		return `${prefix}${segs.join("/")}${suffix}`;
	},
	date: ({ minYear = 2000, maxYear = 2035 } = {}) => (rng) => {
		const start = Date.UTC(minYear, 0, 1);
		const end = Date.UTC(maxYear, 11, 31, 23, 59, 59);
		return new Date(start + Math.floor(rng.next() * (end - start)));
	},
};
