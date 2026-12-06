import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/ARate/compositionAPI/TextAPI.js
function r(r, { maxLocal: i = t(() => 5), valueDisplayed: a = t(() => 0), valueLocal: o = t(() => 0) }) {
	let s = n(r, "alwaysTranslate"), c = n(r, "scoreTemplate"), l = n(r, "showScore"), u = n(r, "showText"), d = n(r, "texts"), f = (e) => {
		if (e) return d.value[Math.ceil(e) - 1];
	}, p = t(() => f(a.value)), m = t(() => ({
		max: i.value,
		value: a.value
	})), h = t(() => l.value), g = t(() => !!(u.value && p.value));
	return {
		ariaValuetext: t(() => {
			if (!o.value) return e({
				placeholder: "_A_RATE_NO_VALUE_",
				alwaysTranslate: s.value
			});
			let t = e({
				placeholder: "_A_RATE_VALUE_{{value}}_{{max}}_",
				alwaysTranslate: s.value,
				extra: {
					max: i.value,
					value: o.value
				}
			}), n = f(o.value);
			return n ? `${t}, ${e({
				placeholder: n,
				alwaysTranslate: s.value
			})}` : t;
		}),
		isScoreVisible: h,
		isTextVisible: g,
		scoreExtra: m,
		scoreTemplate: c,
		textCurrent: p
	};
}
//#endregion
export { r as default };
