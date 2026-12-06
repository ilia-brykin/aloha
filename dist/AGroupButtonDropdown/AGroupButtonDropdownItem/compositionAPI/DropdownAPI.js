import { computed as e, toRef as t } from "vue";
//#region src/AGroupButtonDropdown/AGroupButtonDropdownItem/compositionAPI/DropdownAPI.js
function n(n) {
	let r = t(n, "isLast"), i = t(n, "hasDropdownActions"), a = t(n, "hasDividerBeforeDropdown"), o = e(() => r.value && i.value), s = e(() => o.value && !a.value);
	return {
		isDropdownActionsAfterGroup: e(() => o.value && a.value),
		isDropdownActionsInGroup: s
	};
}
//#endregion
export { n as default };
