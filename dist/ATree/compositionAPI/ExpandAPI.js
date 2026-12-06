import { ref as e, toRef as t, watch as n } from "vue";
import { isArray as r } from "lodash-es";
//#region src/ATree/compositionAPI/ExpandAPI.js
function i(i, { emit: a, getNode: o, isFiltering: s, isNodeVisible: c, nodesByKey: l, rootNodes: u }) {
	let d = t(i, "defaultExpandLevel"), f = t(i, "expanded"), p = t(i, "isAccordion"), m = t(i, "isExpandAll"), h = e(/* @__PURE__ */ new Set()), g = (e) => {
		h.value = new Set(e);
	}, _ = () => {
		a("update:expanded", [...h.value]);
	}, v = () => {
		if (r(f.value)) {
			g(f.value);
			return;
		}
		let e = [];
		l.value.forEach((t) => {
			t.children && (m.value || t.level <= d.value) && e.push(t.key);
		}), g(e), _();
	};
	n(f, () => {
		r(f.value) && g(f.value);
	});
	let y = (e) => e.isLeaf ? !1 : s.value ? (e.children || []).some(c) : h.value.has(e.key), b = ({ node: e, $event: t }) => {
		if (!e || e.isLeaf || h.value.has(e.key)) return;
		let n = new Set(h.value);
		p.value && (e.parent ? e.parent.children : u.value).forEach((t) => {
			t.key !== e.key && n.delete(t.key);
		}), n.add(e.key), h.value = n, a("expand", {
			item: e.item,
			key: e.key,
			$event: t
		}), _();
	}, x = ({ node: e, $event: t }) => {
		if (!e || !h.value.has(e.key)) return;
		let n = new Set(h.value);
		n.delete(e.key), h.value = n, a("collapse", {
			item: e.item,
			key: e.key,
			$event: t
		}), _();
	};
	return {
		collapseAll: () => {
			g([]), _();
		},
		collapseNode: x,
		expandAll: () => {
			let e = [];
			l.value.forEach((t) => {
				t.children && e.push(t.key);
			}), g(e), _();
		},
		expandNode: b,
		expandToKey: (e) => {
			let t = new Set(h.value), n = o(e)?.parent;
			for (; n;) t.add(n.key), n = n.parent;
			h.value = t;
		},
		expandedKeys: h,
		initExpanded: v,
		isNodeExpanded: y,
		toggleNode: ({ node: e, $event: t }) => {
			h.value.has(e.key) ? x({
				node: e,
				$event: t
			}) : b({
				node: e,
				$event: t
			});
		}
	};
}
//#endregion
export { i as default };
