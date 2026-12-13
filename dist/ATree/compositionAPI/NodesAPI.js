import { getItemValue as e, getItemsFromJson as t } from "../utils/utils.js";
import { computed as n, ref as r, toRef as i } from "vue";
import { isArray as a, isFunction as o, isNil as s, isUndefined as c } from "lodash-es";
//#region src/ATree/compositionAPI/NodesAPI.js
function l(l) {
	let u = i(l, "data"), d = i(l, "json"), f = i(l, "keyChildren"), p = i(l, "keyDisabled"), m = i(l, "keyId"), h = i(l, "keyIsLeaf"), g = i(l, "keyLabel"), _ = i(l, "load"), v = r({}), y = n(() => !c(d.value)), b = n(() => y.value ? t(d.value) : a(u.value) ? u.value : []), x = n(() => o(_.value)), S = n(() => {
		let t = /* @__PURE__ */ new Map(), n = 0, r = {
			id: y.value ? "id" : m.value,
			label: y.value ? "label" : g.value,
			children: y.value ? "children" : f.value,
			disabled: y.value ? void 0 : p.value,
			isLeaf: y.value ? void 0 : h.value
		}, i = ({ list: o, level: c, parent: l }) => o.map((u, d) => {
			let f = e({
				item: u,
				key: r.id
			}), p = s(f) ? `${l ? l.key : ""}/${d}` : f, m = {
				uid: n++,
				key: p,
				label: e({
					item: u,
					key: r.label
				}) ?? "",
				item: u,
				level: c,
				parent: l,
				index: d,
				setSize: o.length,
				disabled: !!e({
					item: u,
					key: r.disabled
				}) || !!l?.disabled,
				isLoaded: !1
			};
			t.set(p, m);
			let h = e({
				item: u,
				key: r.children
			});
			return !a(h) && x.value && v.value[p] && (h = v.value[p], m.isLoaded = !0), a(h) && h.length ? (m.children = i({
				list: h,
				level: c + 1,
				parent: m
			}), m.isLeaf = !1) : x.value && !a(h) && !e({
				item: u,
				key: r.isLeaf
			}) ? (m.children = void 0, m.isLeaf = !1, m.isLazy = !0) : (m.children = void 0, m.isLeaf = !0), m;
		});
		return {
			nodes: i({
				list: b.value,
				level: 1,
				parent: void 0
			}),
			nodesByKey: t
		};
	}), C = n(() => S.value.nodes), w = n(() => S.value.nodesByKey);
	return {
		getAncestors: (e) => {
			let t = [], n = e?.parent;
			for (; n;) t.push(n), n = n.parent;
			return t;
		},
		getDescendants: (e) => {
			let t = [], n = (e) => {
				(e || []).forEach((e) => {
					t.push(e), n(e.children);
				});
			};
			return n(e.children), t;
		},
		getNode: (e) => w.value.get(e),
		isJson: y,
		isLazy: x,
		loadedChildren: v,
		nodesByKey: w,
		rootNodes: C
	};
}
//#endregion
export { l as default };
