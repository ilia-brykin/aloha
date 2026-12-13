import { computed as e, toRef as t } from "vue";
//#region src/AMenu/AMenuPanelGroup/compositionAPI/GroupItemsAPI.js
function n(n) {
	let r = t(n, "groupItems");
	return { hasItems: e(() => r.value.length > 0) };
}
//#endregion
export { n as default };
