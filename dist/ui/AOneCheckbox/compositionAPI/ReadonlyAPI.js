import { computed as e, toRef as t } from "vue";
//#region src/ui/AOneCheckbox/compositionAPI/ReadonlyAPI.js
function n(n) {
	let r = t(n, "modelValue"), i = t(n, "trueValue"), a = t(n, "falseValue");
	return { modelValueReadonly: e(() => r.value === i.value ? "_YES_" : r.value === a.value ? "_NO_" : r.value) };
}
//#endregion
export { n as default };
