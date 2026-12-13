import { computed as e, ref as t } from "vue";
//#region src/AMenu/compositionAPI/PanelMainAPI.js
function n({ isMenuOpen: n = e(() => !1), panelParentsOpen: r = t([]) }) {
	return { isLeastOnePanelOpenAndMenuClosed: e(() => !n.value && r.value.length > 0) };
}
//#endregion
export { n as default };
