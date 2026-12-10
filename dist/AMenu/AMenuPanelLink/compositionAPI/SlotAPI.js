import { computed as e, inject as t, toRef as n } from "vue";
import { get as r } from "lodash-es";
// src/AMenu/AMenuPanelLink/compositionAPI/SlotAPI.js
function i(i) {
	let a = n(i, "item"), o = t("keySlot");
	return { currentSlot: e(() => {
		if (o.value) return r(a.value, o.value);
	}) };
}
export { i as default };
