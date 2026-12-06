import { computed as e, toRef as t } from "vue";
//#region src/ATable/ATableTd/compositionAPI/SlotAPI.js
function n(n) {
	let r = t(n, "column"), i = t(n, "isFooter"), a = e(() => i.value ? r.value.footerSlot : r.value.slot);
	return {
		hasSlot: e(() => !!a.value),
		slotName: a
	};
}
//#endregion
export { n as default };
