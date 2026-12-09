import { h } from "hastscript";
import { SKIP, visit } from "unist-util-visit";
import { shouldAddNoReferrer } from "../utils/image-utils.ts";

export default function rehypeFigure() {
	return (tree) => {
		visit(tree, "element", (node, index, parent) => {
			if (node.tagName !== "img") return;

			const imgProps = { ...node.properties };
			if (
				typeof imgProps.src === "string" &&
				!imgProps.referrerPolicy &&
				!imgProps.referrerpolicy &&
				shouldAddNoReferrer(imgProps.src)
			) {
				imgProps.referrerPolicy = "no-referrer";
			}

			// 已经在 <figure> 内的图片只补 referrerPolicy，不重复包裹（幂等）
			if (parent?.type === "element" && parent.tagName === "figure") {
				node.properties = imgProps;
				return;
			}

			const alt = typeof imgProps.alt === "string" ? imgProps.alt : "";
			if (!alt || alt.trim() === "") {
				node.properties = imgProps;
				return;
			}

			const centerFigure = h(
				"center",
				h("figure", [h("img", imgProps), h("figcaption", alt)]),
			);
			if (parent && typeof index === "number") {
				parent.children[index] = centerFigure;
				return SKIP;
			}
		});
	};
}
