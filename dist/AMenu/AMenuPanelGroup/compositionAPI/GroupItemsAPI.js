import { computed as e, toRef as t } from "vue";
// src/AMenu/AMenuPanelGroup/compositionAPI/GroupItemsAPI.js
function n(n) {
	let r = t(n, "groupItems");
	return { hasItems: e(() => r.value.length > 0) };
}
export { n as default };
