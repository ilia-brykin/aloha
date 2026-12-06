import { computed as e, inject as t, toRef as n } from "vue";
//#region src/AMenu/AMenuPanelLink/compositionAPI/TabindexAPI.js
function r(r) {
	let i = n(r, "isLinkInSearchPanel"), a = n(r, "isPanelOpen"), o = t("isMenuOpen"), s = t("isPanelMain", !1), c = t("isChildPanelOpen", !1);
	return { tabindex: e(() => i.value || s.value || a.value || !o.value && c.value ? 0 : -1) };
}
//#endregion
export { r as default };
