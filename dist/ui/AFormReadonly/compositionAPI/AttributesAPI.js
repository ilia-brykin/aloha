import { hasMissingTranslation as e } from "../../../ATranslation/compositionAPI/MissingTranslationAPI.js";
import { computed as t, inject as n, toRef as r } from "vue";
import { isNil as i } from "lodash-es";
//#region src/ui/AFormReadonly/compositionAPI/AttributesAPI.js
function a(a) {
	let o = r(a, "id"), s = r(a, "helpText"), c = r(a, "label"), l = r(a, "labelScreenReader"), u = n("isRangeProvide", !1), d = t(() => `${o.value}_label`), f = t(() => `${o.value}_help_text`), p = t(() => `${o.value}_value`), m = t(() => {
		if (!u.value && (c.value || l.value)) return d.value;
	});
	return {
		ariaDescribedby: t(() => {
			if (!u.value) return !i(s.value) && s.value !== "" && !(a.hideHelpTextWithoutTranslation && e([s.value])) ? `${p.value} ${f.value}` : `${p.value}`;
		}),
		ariaLabelledby: m,
		helpTextId: f,
		isRangeProvide: u,
		labelId: d,
		role: t(() => {
			if (!u.value) return "group";
		}),
		valueId: p
	};
}
//#endregion
export { a as default };
