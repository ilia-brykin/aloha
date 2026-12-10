import { computed as e, toRef as t } from "vue";
import { isNil as n } from "lodash-es";
// src/ui/AFormReadonly/compositionAPI/ModelAPI.js
function r(r) {
	let i = t(r, "modelValue"), a = t(r, "readonlyDefault");
	return { modelValueReadonly: e(() => n(i.value) || i.value === "" ? a.value : i.value) };
}
export { r as default };
