import { computed as e, toRef as t } from "vue";
import { isNil as n } from "lodash-es";
// src/ui/AInputOtp/compositionAPI/ReadonlyAPI.js
function r(r) {
	let i = t(r, "mask"), a = t(r, "modelValue"), o = t(r, "readonlyMaskSymbol");
	return { modelValueReadonly: e(() => n(a.value) || a.value === "" ? a.value : i.value ? o.value.repeat(`${a.value}`.length) : a.value) };
}
export { r as default };
