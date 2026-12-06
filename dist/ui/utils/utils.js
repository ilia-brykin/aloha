import { typesContainer as e, typesModelArray as t, typesModelObject as n } from "../const/AUiTypes.js";
import { filter as r, forEach as i, get as a, isArray as o, isEmpty as s, isNil as c } from "lodash-es";
//#region src/ui/utils/utils.js
var l = (e) => e.type === "validatedJson" && e.mode === "list";
function u(e) {
	return `clickALabel_${e}`;
}
function d({ elements: e }) {
	return e?.length ? r(e, (e) => e.isRender === !1 || e.isHide === !0 || e?.children?.length && !l(e) && (e.children = d({ elements: e.children }), !e.children.length) ? !1 : e.required) : [];
}
function f({ elements: r, model: u }) {
	let d = !1;
	return i(r, (r) => {
		let i = a(u, r.id);
		if (t.value[r.type] || l(r)) {
			if (!o(i) || !i.length) return d = !0, !1;
		} else if (n.value[r.type]) {
			if (s(i)) return d = !0, !1;
		} else if (r.children?.length) {
			if (d = f({
				elements: r.children,
				model: i
			}), d) return !1;
		} else if (!e.value[r.type] && (c(i) || i === "")) return d = !0, !1;
	}), d;
}
//#endregion
export { d as filterVisibleRequiredUiElements, u as getLabelClickEventName, f as isAnyRequiredUiElementEmpty };
