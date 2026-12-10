import { computed as e, toRef as t } from "vue";
// src/ui/ACheckbox/ACheckboxItem/compositionAPI/ButtonGroupAPI.js
function n(n) {
	let r = t(n, "dataItem"), i = t(n, "isButtonGroup"), a = t(n, "classButtonGroupDefault");
	return { classButton: e(() => {
		if (i.value) return r.value.classButton || a.value;
	}) };
}
export { n as default };
