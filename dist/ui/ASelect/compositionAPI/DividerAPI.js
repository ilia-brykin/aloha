import { computed as e, toRef as t } from "vue";
//#region src/ui/ASelect/compositionAPI/DividerAPI.js
function n(n, { isMultiselect: r = e(() => !1) }) {
	let i = t(n, "isSelectAll"), a = t(n, "isDeselectAll");
	return { isDividerSelectDeselectVisible: e(() => r.value && (i.value || a.value)) };
}
//#endregion
export { n as default };
