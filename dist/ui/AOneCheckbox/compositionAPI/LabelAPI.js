import { computed as e, toRef as t } from "vue";
import { isNil as n } from "lodash-es";
//#region src/ui/AOneCheckbox/compositionAPI/LabelAPI.js
function r(r) {
	let i = t(r, "label");
	return { hasLabel: e(() => !n(i.value)) };
}
//#endregion
export { r as default };
