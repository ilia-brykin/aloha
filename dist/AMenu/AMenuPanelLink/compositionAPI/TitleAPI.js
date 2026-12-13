import { computed as e, toRef as t } from "vue";
//#region src/AMenu/AMenuPanelLink/compositionAPI/TitleAPI.js
function n(n, { isLinkRendered: r = e(() => !1), isLinkOpenPanelMain: i = e(() => !1), isLinkOpenPanelSecondaryMenuClose: a = e(() => !1), labelWithoutFilter: o = e(() => "") }) {
	let s = t(n, "item"), c = e(() => !!s.value.isTitleHtml), l = e(() => i.value ? "_A_MENU_2_TO_MAIN_MENU_" : a.value ? ["_A_MENU_2_CLOSE_SUBMENU_", s.value.title || o.value] : ["_A_MENU_2_OPEN_SUBMENU_", s.value.title || o.value]);
	return {
		isTitleHtml: c,
		titleSubmenu: l,
		titleLocal: e(() => r.value ? s.value.title || o.value : l.value),
		titleAttributes: e(() => ({
			minWidth: s.value.titleHtmlMinWidth,
			width: s.value.titleHtmlWidth,
			maxWidth: s.value.titleHtmlMaxWidth
		}))
	};
}
//#endregion
export { n as default };
