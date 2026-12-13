import e from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/AWizard/compositionAPI/AttributesAPI.js
function r(r) {
	let i = n(r, "ariaLabel"), a = n(r, "ariaLabelSteps"), o = n(r, "extra"), s = n(r, "id"), { getTranslationAttributes: c, getTranslatedText: l, isPlaceholderTranslate: u } = e(), d = (e) => {
		let t = u(e);
		return c({
			attr: "aria-label",
			value: e,
			translation: t ? l({
				placeholder: e,
				extra: o.value
			}) : void 0,
			isTranslate: t
		});
	};
	return {
		ariaLabelAttributes: t(() => i.value ? {
			role: "group",
			...d(i.value)
		} : {}),
		ariaLabelStepsAttributes: t(() => d(a.value)),
		idProgressbar: t(() => `${s.value}_progressbar`)
	};
}
//#endregion
export { r as default };
