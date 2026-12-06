import { getTranslatedText as e } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, toRef as n } from "vue";
import { toUpper as r } from "lodash-es";
//#region src/AAvatar/compositionAPI/AttributesAPI.js
function i(i) {
	let a = n(i, "alt"), o = n(i, "decorative"), s = n(i, "name"), c = n(i, "status"), l = n(i, "statusText"), u = t(() => c.value ? e({ placeholder: l.value || `_A_AVATAR_STATUS_${r(c.value)}_` }) : ""), d = t(() => {
		let t = e({ placeholder: a.value }) || s.value || e({ placeholder: "_A_AVATAR_ARIA_LABEL_" });
		return u.value ? `${t}, ${u.value}` : t;
	});
	return { attributes: t(() => o.value ? { "aria-hidden": "true" } : {
		role: "img",
		"aria-label": d.value
	}) };
}
//#endregion
export { i as default };
