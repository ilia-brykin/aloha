import { computed as e, toRef as t } from "vue";
// src/AMenu/AMenuPanelLink/compositionAPI/LinkAPI.js
function n(n) {
	let r = t(n, "item"), i = e(() => !!r.value.disabled), a = e(() => i.value ? "#" : r.value.to);
	return {
		isItemLink: e(() => !!r.value.to),
		isLinkDisabled: i,
		toLocal: a
	};
}
export { n as default };
