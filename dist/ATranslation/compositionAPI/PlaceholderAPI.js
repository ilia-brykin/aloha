import e from "../../compositionAPI/AMobileAPI.js";
import t from "./ATranslationAPI.js";
import n from "./UtilsAPI.js";
import { computed as r, toRef as i } from "vue";
import { isPlainObject as a, isUndefined as o } from "lodash-es";
//#region src/ATranslation/compositionAPI/PlaceholderAPI.js
function s(s) {
	let c = i(s, "alwaysTranslate"), l = i(s, "extra"), u = i(s, "placeholder"), { translationChanges: d } = t(), { isPlaceholderTranslate: f, getTranslatedText: p, getTranslationAttributes: m } = n(), { isMobileWidth: h } = e(), g = r(() => a(u.value) ? h.value ? u.value.mobile : u.value.desktop : u.value), _ = r(() => !o(g.value)), v = r(() => !(!_.value || !f(g.value))), y = r(() => {
		if (d.value) return v.value ? p({
			placeholder: g.value,
			extra: l.value,
			alwaysTranslate: c.value
		}) : g.value;
	});
	return {
		hasPlaceholder: _,
		placeholderAttributes: r(() => _.value ? m({
			attr: "placeholder",
			translation: y.value,
			value: g.value,
			isTranslate: v.value
		}) : {})
	};
}
//#endregion
export { s as default };
