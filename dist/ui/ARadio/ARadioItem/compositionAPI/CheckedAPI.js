import { computed as e, toRef as t } from "vue";
import { isArray as n } from "lodash-es";
//#region src/ui/ARadio/ARadioItem/compositionAPI/CheckedAPI.js
function r(r, { valueLocal: i = e(() => void 0) }) {
	let a = t(r, "modelValue");
	return { isChecked: e(() => n(a.value) ? a.value.indexOf(i.value) !== -1 : a.value === i.value) };
}
//#endregion
export { r as default };
