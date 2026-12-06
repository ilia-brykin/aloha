import { computed as e, ref as t, toRef as n } from "vue";
//#region src/ATable/compositionAPI/StickyAPI.js
function r(r, { isMobile: i = t(void 0), modelIsTableWithoutScrollComputed: a = e(() => void 0) }) {
	let o = n(r, "rowActionsSticky");
	return { isRowActionsStickyLocal: e(() => !(i.value || !o.value || a.value)) };
}
//#endregion
export { r as default };
