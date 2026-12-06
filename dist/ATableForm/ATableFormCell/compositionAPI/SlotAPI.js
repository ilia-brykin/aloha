import { computed as e, toRef as t } from "vue";
//#region src/ATableForm/ATableFormCell/compositionAPI/SlotAPI.js
function n(n) {
	let r = t(n, "column"), i = t(n, "isFooter"), a = e(() => i.value ? r.value.footerSlot : r.value.slot), o = e(() => i.value ? r.value.footerSlotAfter : r.value.slotAfter);
	return {
		hasSlot: e(() => !!a.value),
		hasSlotAfter: e(() => !!o.value),
		slotName: a,
		slotNameAfter: o
	};
}
//#endregion
export { n as default };
