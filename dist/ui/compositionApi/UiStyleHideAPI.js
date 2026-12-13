import { AModelDependenciesInjection as e } from "../const/UiInjectionKeys.js";
import { computed as t, inject as n, toRef as r, unref as i } from "vue";
import { forEach as a, isArray as o, isEmpty as s, isPlainObject as c } from "lodash-es";
//#region src/ui/compositionApi/UiStyleHideAPI.js
function l(l) {
	let u = r(l, "dependencies"), d = r(l, "isHide"), f = r(l, "modelDependencies"), p = n(e, void 0), m = t(() => s(f.value) ? p === void 0 ? f.value : i(p) : f.value), h = ({ id: e, value: t }) => m.value?.[e] === t, g = t(() => {
		if (!u.value) return !1;
		if (c(u.value)) return !h(u.value);
		if (o(u.value)) {
			let e = !1;
			return a(u.value, (t) => {
				if (!h(t)) return e = !0, !1;
			}), e;
		}
		return !1;
	});
	return { componentStyleHide: t(() => d.value || g.value ? "display: none;" : "") };
}
//#endregion
export { l as default };
