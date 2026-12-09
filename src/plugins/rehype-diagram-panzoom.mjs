import { h } from "hastscript";
import { visit } from "unist-util-visit";
import clientScript from "./diagram-panzoom-script.js?raw";
import { DIAGRAM_CONTAINER } from "./utils/diagramConstants.js";

const injectedTrees = new WeakSet();

function hasDiagramContainer(tree) {
	let found = false;
	visit(tree, "element", (node) => {
		if (found) return;
		const cls = node.properties?.class ?? node.properties?.className;
		if (
			typeof cls === "string" &&
			cls.split(/\s+/).includes(DIAGRAM_CONTAINER)
		) {
			found = true;
		} else if (Array.isArray(cls) && cls.includes(DIAGRAM_CONTAINER)) {
			found = true;
		}
	});
	return found;
}

export function rehypeDiagramPanZoom() {
	return (tree) => {
		if (injectedTrees.has(tree)) return;
		// 仅在文档实际包含图表容器时才注入客户端脚本，避免污染所有普通文章/页面
		if (!hasDiagramContainer(tree)) return;
		injectedTrees.add(tree);

		const script = h("script", { type: "text/javascript" }, clientScript);
		tree.children = [...(tree.children || []), script];
	};
}
