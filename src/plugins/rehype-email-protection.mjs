import { h } from "hastscript";
import { visit } from "unist-util-visit";

function rot13(str) {
	return str.replace(/[a-zA-Z]/g, (char) => {
		const start = char <= "Z" ? 65 : 97;
		return String.fromCharCode(
			((char.charCodeAt(0) - start + 13) % 26) + start,
		);
	});
}

function encodeBase64Utf8(str) {
	return Buffer.from(str, "utf8").toString("base64");
}

export default function rehypeEmailProtection(options = {}) {
	const { method = "base64" } = options;
	const encode = (str) =>
		method === "rot13" ? rot13(str) : encodeBase64Utf8(str);
	const decodeExpr =
		method === "rot13"
			? "e.replace(/[a-zA-Z]/g,function(c){var s=c<='Z'?65:97;return String.fromCharCode(((c.charCodeAt(0)-s+13)%26)+s)})"
			: "new TextDecoder().decode(Uint8Array.from(atob(e),function(c){return c.charCodeAt(0)}))";

	return (tree) => {
		visit(tree, "element", (node, index, parent) => {
			if (node.tagName !== "a") return;
			const href = node.properties?.href;
			if (typeof href !== "string" || !/^mailto:/i.test(href)) return;

			const email = href.slice(7);
			const otherProps = { ...node.properties };
			delete otherProps.href;

			const protectedLink = h(
				"a",
				{
					...otherProps,
					href: "#",
					"data-encoded-email": encode(email),
					onclick: `(function(){var e=this.getAttribute('data-encoded-email');this.href='mailto:'+${decodeExpr};this.removeAttribute('data-encoded-email');this.removeAttribute('onclick');this.click();return false;}).call(this);`,
				},
				node.children,
			);

			if (parent && typeof index === "number") {
				parent.children[index] = protectedLink;
			}
		});
	};
}
