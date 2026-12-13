import { computed as e, inject as t } from "vue";
//#region src/AMenu/AMenuPanelLink/compositionAPI/SplitAPI.js
function n(n, { countChildren: r = e(() => 0), isItemLink: i = e(() => !1) }) {
	let a = t("isMenuOpen"), o = t("isPanelMain"), s = e(() => r.value > 0), c = e(() => s.value && o.value && !a.value), l = e(() => i.value && !c.value);
	return {
		isLinkRendered: l,
		isSplit: e(() => l.value && s.value)
	};
}
//#endregion
export { n as default };
