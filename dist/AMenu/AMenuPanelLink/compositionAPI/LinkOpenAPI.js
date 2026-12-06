import { computed as e, inject as t } from "vue";
//#region src/AMenu/AMenuPanelLink/compositionAPI/LinkOpenAPI.js
function n(n, { id: r = e(() => "") }) {
	let i = t("isChildPanelOpen"), a = t("isMenuOpen"), o = t("isPanelMain"), s = t("panelParentsOpen"), c = e(() => o.value && s.value[0] === r.value), l = e(() => !a.value && i.value && s.value.indexOf(r.value) !== -1);
	return {
		isLinkOpen: e(() => c.value || l.value),
		isLinkOpenPanelMain: c,
		isLinkOpenPanelSecondaryMenuClose: l
	};
}
//#endregion
export { n as default };
