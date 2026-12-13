import { getJsonValueText as e } from "../utils/utils.js";
import { computed as t, toRef as n } from "vue";
import { isFunction as r, toLower as i, trim as a } from "lodash-es";
//#region src/ATree/compositionAPI/FilterAPI.js
function o(o, { isJson: s, nodesByKey: c }) {
	let l = n(o, "filterMethod"), u = n(o, "searchModel"), d = t(() => a(u.value || "")), f = t(() => !!d.value), p = (t) => {
		if (r(l.value)) return !!l.value({
			item: t.item,
			label: t.label,
			searchModel: d.value
		});
		let n = i(d.value);
		return i(String(t.label)).includes(n) ? !0 : s.value && !t.children && i(e(t.item)).includes(n);
	}, m = t(() => {
		let e = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set();
		return f.value && c.value.forEach((n) => {
			if (!p(n)) return;
			e.add(n.key);
			let r = n;
			for (; r && !t.has(r.key);) t.add(r.key), r = r.parent;
		}), {
			matched: e,
			visible: t
		};
	});
	return {
		countMatched: t(() => m.value.matched.size),
		isFiltering: f,
		isNodeMatched: (e) => f.value && m.value.matched.has(e.key),
		isNodeVisible: (e) => !f.value || m.value.visible.has(e.key),
		searchModelLocal: d
	};
}
//#endregion
export { o as default };
