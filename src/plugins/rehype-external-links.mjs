import { visit } from "unist-util-visit";

export default function rehypeExternalLinks(options = {}) {
	const siteUrl = options.siteUrl || "";
	let siteHost = "";
	try {
		siteHost = new URL(siteUrl).host.toLowerCase();
	} catch {
		/* ignore */
	}

	return (tree) => {
		visit(tree, "element", (node) => {
			if (node.tagName !== "a") return;
			const href = node.properties?.href;
			if (typeof href !== "string" || !/^https?:\/\//i.test(href)) return;

			if (siteHost) {
				try {
					if (new URL(href).host.toLowerCase() === siteHost) return;
				} catch {
					/* ignore */
				}
			}

			node.properties.target = "_blank";
			node.properties.rel = "noopener noreferrer";
		});
	};
}
