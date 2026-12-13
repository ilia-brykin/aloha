import e from "../../compositionAPI/AMobileAPI.js";
import t from "./ATranslationAPI.js";
import n from "./UtilsAPI.js";
import { computed as r, toRef as i } from "vue";
import { isPlainObject as a, isUndefined as o } from "lodash-es";
//#region src/ATranslation/compositionAPI/AriaLabelAPI.js
function s(s) {
	let c = i(s, "alwaysTranslate"), l = i(s, "ariaLabel"), u = i(s, "extra"), { translationChanges: d } = t(), { isPlaceholderTranslate: f, getTranslatedText: p, getTranslationAttributes: m } = n(), { isMobileWidth: h } = e(), g = r(() => a(l.value) ? h.value ? l.value.mobile : l.value.desktop : l.value), _ = r(() => !o(g.value)), v = r(() => !(!_.value || !f(g.value))), y = r(() => {
		if (d.value) return v.value ? p({
			placeholder: g.value,
			extra: u.value,
			alwaysTranslate: c.value
		}) : g.value;
	});
	return {
		ariaLabelAttributes: r(() => _.value ? m({
			attr: "aria-label",
			translation: y.value,
			value: g.value,
			isTranslate: v.value
		}) : {}),
		hasAriaLabel: _
	};
}
//#endregion
export { s as default };
