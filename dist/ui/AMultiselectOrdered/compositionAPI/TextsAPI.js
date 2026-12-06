import { AMultiselectOrderedTexts as e } from "../utils/texts.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/AMultiselectOrdered/compositionAPI/TextsAPI.js
function r(r) {
	let i = n(r, "texts"), a = t(() => i.value.btnDeleteTitle || e.btnDeleteTitle), o = t(() => i.value.btnDownTitle || e.btnDownTitle), s = t(() => i.value.btnGroupAriaLabel || e.btnGroupAriaLabel), c = t(() => i.value.btnUpTitle || e.btnUpTitle), l = t(() => i.value.deselectAll || e.deselectAll), u = t(() => i.value.modelEmpty || e.modelEmpty), d = t(() => i.value.selectAll || e.selectAll);
	return {
		textBtnDeleteTitle: a,
		textBtnDownTitle: o,
		textBtnGroupAriaLabel: s,
		textBtnUpTitle: c,
		textDeselectAll: l,
		textGroupAllAriaLabel: t(() => i.value.groupAllAriaLabel || e.groupAllAriaLabel),
		textModelEmpty: u,
		textSelectAll: d
	};
}
//#endregion
export { r as default };
