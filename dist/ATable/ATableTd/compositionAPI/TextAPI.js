import e from "../../../directives/ASafeHtml.js";
import { computed as t, h as n, inject as r, toRef as i, withDirectives as a } from "vue";
import { forEach as o, get as s, isUndefined as c } from "lodash-es";
//#region src/ATable/ATableTd/compositionAPI/TextAPI.js
function l(l) {
	let u = i(l, "column"), d = i(l, "isFooter"), f = i(l, "row"), p = r("columnsDefaultValue"), m = r("valuesForColumnDefault"), h = t(() => d.value && "footerDefaultValue" in u.value ? u.value.footerDefaultValue : "defaultValue" in u.value ? u.value.defaultValue : c(p.value) ? "" : p.value), g = t(() => d.value ? u.value.footerKeyLabel : u.value.keyLabel), _ = t(() => d.value ? u.value.footerKeyLabelSafeHtml : u.value.keyLabelSafeHtml), v = t(() => d.value ? u.value.footerKeyLabelHtml : u.value.keyLabelHtml), y = t(() => {
		if (g.value) return s(f.value, g.value);
	}), b = t(() => {
		if (_.value) return s(f.value, _.value);
	}), x = t(() => {
		if (v.value) return s(f.value, v.value);
	}), S = (e) => {
		let t = !1;
		return o(m.value, (n) => {
			if (e === n) return t = !0, !1;
		}), t ? h.value : e;
	}, C = t(() => S(y.value)), w = t(() => S(b.value)), T = t(() => S(x.value));
	return { textOrHtmlRender: t(() => {
		if (g.value) return n("span", null, C.value);
		if (_.value) return n("div", { innerHTML: w.value });
		if (v.value) return a(n("div"), [[e, T.value]]);
	}) };
}
//#endregion
export { l as default };
