import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { dirname, extname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const SRC = resolve(ROOT, "src");

const ALIAS_PREFIXES = [
	["@/", `${SRC}/`],
	["@components/", `${SRC}/components/`],
	["@assets/", `${SRC}/assets/`],
	["@constants/", `${SRC}/constants/`],
	["@utils/", `${SRC}/utils/`],
	["@i18n/", `${SRC}/i18n/`],
	["@layouts/", `${SRC}/layouts/`],
	["@pages/", `${SRC}/pages/`],
	["@config/", `${SRC}/config/`],
	["@types/", `${SRC}/types/`],
];

const TRY_EXTS = ["", ".ts", ".mjs", ".js", ".json", "/index.ts", "/index.mjs", "/index.js"];

function resolveFileCandidate(basePath) {
	for (const ext of TRY_EXTS) {
		const candidate = `${basePath}${ext}`;
		if (existsSync(candidate) && !candidate.endsWith("/")) {
			try {
				readFileSync(candidate, { flag: "r" });
				return candidate;
			} catch {
				// directory, skip
			}
		}
	}
	return null;
}

if (!globalThis.__whois67LoaderRegistered) {
	globalThis.__whois67LoaderRegistered = true;

	registerHooks({
		resolve(specifier, context, nextResolve) {
			if (specifier === "astro:content") {
				return { url: "virtual:astro-content", shortCircuit: true };
			}
			if (specifier === "@config") {
				const hit = resolveFileCandidate(resolve(SRC, "config"));
				if (hit) return { url: pathToFileURL(hit).href, shortCircuit: true };
			}
			for (const [prefix, targetDir] of ALIAS_PREFIXES) {
				if (specifier.startsWith(prefix)) {
					const hit = resolveFileCandidate(resolve(targetDir, specifier.slice(prefix.length)));
					if (hit) return { url: pathToFileURL(hit).href, shortCircuit: true };
				}
			}
			if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith("file://")) {
				const [cleanSpec, query] = specifier.split("?");
				const parentDir = dirname(fileURLToPath(context.parentURL));
				const hit = resolveFileCandidate(resolve(parentDir, cleanSpec));
				if (hit) {
					const suffix = query ? `?${query}` : "";
					return { url: `${pathToFileURL(hit).href}${suffix}`, shortCircuit: true };
				}
			}
			return nextResolve(specifier, context);
		},

		load(url, context, nextLoad) {
			if (url === "virtual:astro-content") {
				return {
					format: "module",
					shortCircuit: true,
					source: "export async function getCollection() { return []; }\n",
				};
			}
			if (url.startsWith("file://")) {
				const parsed = new URL(url);
				const filePath = fileURLToPath(parsed);
				if (parsed.search === "?raw") {
					const raw = readFileSync(filePath, "utf8");
					return {
						format: "module",
						shortCircuit: true,
						source: `export default ${JSON.stringify(raw)};\n`,
					};
				}
				const ext = extname(filePath);
				if (ext === ".json") {
					const raw = readFileSync(filePath, "utf8");
					return {
						format: "module",
						shortCircuit: true,
						source: `export default ${raw};\n`,
					};
				}
				if (ext === ".ts" || ext === ".tsx") {
					const source = readFileSync(filePath, "utf8").replaceAll(
						"import.meta.env",
						"({ BASE_URL: '/', PROD: true, DEV: false })",
					);
					const { outputText } = ts.transpileModule(source, {
						fileName: filePath,
						compilerOptions: {
							target: ts.ScriptTarget.ES2022,
							module: ts.ModuleKind.ESNext,
							verbatimModuleSyntax: false,
						},
					});
					return {
						format: "module",
						shortCircuit: true,
						source: outputText,
					};
				}
			}
			return nextLoad(url, context);
		},
	});
}
