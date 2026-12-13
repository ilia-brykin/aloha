import { getAncestorPointers as e, getContainerPointers as t } from "../utils/flatten.js";
import { ref as n, toRef as r, watch as i } from "vue";
//#region src/ui/AJsonEditor/compositionAPI/ExpandAPI.js
function a(a, { document: o = n(void 0) }) {
	let s = r(a, "expandLevel"), c = r(a, "expandedPaths"), l = r(a, "arrayPageSize"), u = n(/* @__PURE__ */ new Set()), d = n({}), f = !1, p = (e) => {
		u.value = new Set(e);
	}, m = (e) => {
		p(t(o.value, e));
	};
	i(o, (e) => {
		f || e === void 0 || (f = !0, m(s.value), c.value?.length && p([...u.value, ...c.value]));
	}, { immediate: !0 });
	let h = (e) => u.value.has(e), g = (e) => {
		u.value.has(e) || p([...u.value, e]);
	}, _ = (e) => {
		if (u.value.has(e)) {
			let t = new Set(u.value);
			t.delete(e), u.value = t;
		}
	};
	return {
		collapse: _,
		collapseAll: () => p([""]),
		expand: g,
		expandAll: () => p(t(o.value)),
		expanded: u,
		expandPath: (t) => {
			p([...u.value, ...e(t)]);
		},
		expandPointers: (e) => {
			p([...u.value, ...e]);
		},
		expandToLevel: m,
		isExpanded: h,
		pageLimits: d,
		showMore: (e) => {
			d.value = {
				...d.value,
				[e]: (d.value[e] || l.value) + l.value
			};
		},
		toggle: (e) => h(e) ? _(e) : g(e)
	};
}
//#endregion
export { a as default };
