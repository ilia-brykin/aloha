import e from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/compositionApi/UiUrlAPI.js
function r(r) {
	let i = n(r, "url"), a = n(r, "urlTemplateData"), { replaceText: o } = e();
	return { urlLocal: t(() => !i.value?.includes("{{") || !i.value.includes("}}") ? i.value : o({
		text: i.value,
		object: a.value
	})) };
}
//#endregion
export { r as default };
