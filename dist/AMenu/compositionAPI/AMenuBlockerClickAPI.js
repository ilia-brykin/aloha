import { computed as e, toRef as t } from "vue";
// src/AMenu/compositionAPI/AMenuBlockerClickAPI.js
function n(n, { closeAllPanels: r = () => {} }) {
	let i = t(n, "isBlockerClickable"), a = () => {
		r();
	};
	return { attributesBlockerClick: e(() => {
		let e = {};
		return i.value && (e.onClick = a, e.class = "a_menu__blocker a_menu_clickable"), e;
	}) };
}
export { n as default };
