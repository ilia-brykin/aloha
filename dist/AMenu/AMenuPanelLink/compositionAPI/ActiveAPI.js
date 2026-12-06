import { computed as e, inject as t, toRef as n } from "vue";
//#region src/AMenu/AMenuPanelLink/compositionAPI/ActiveAPI.js
function r(r, { id: i = e(() => void 0) }) {
	let a = n(r, "isLinkInSearchPanel"), o = t("activeRoutesIds");
	return { isLinkActive: e(() => !a.value && o.value.indexOf(i.value) !== -1) };
}
//#endregion
export { r as default };
