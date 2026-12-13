import { getTranslatedAttributes as e } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/ACarousel/compositionAPI/AriaLabelAPI.js
function r(r) {
	let i = n(r, "ariaLabel"), a = n(r, "extra");
	return { ariaLabelAttributes: t(() => e({
		attr: "aria-label",
		placeholder: i.value,
		extra: a.value
	})) };
}
//#endregion
export { r as default };
