import e from "../../ACheckbox/ACheckboxItem/ACheckboxItem.js";
import t from "../../ARadio/ARadioItem/ARadioItem.js";
import n from "../../ASelect/ASelectElement/ASelectElement.js";
import { computed as r, toRef as i } from "vue";
//#region src/ui/ACheckboxRadioGroups/compostionAPI/ComponentAPI.js
function a(a) {
	let o = i(a, "type"), s = r(() => o.value === "select" || o.value === "multiselect");
	return {
		currentComponent: r(() => o.value === "radio" ? t : o.value === "checkbox" ? e : s.value ? n : ""),
		isComponentSelect: s
	};
}
//#endregion
export { a as default };
