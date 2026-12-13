import { computed as e, ref as t, toRef as n } from "vue";
//#region src/AMenu/compositionAPI/LinkClickAPI.js
function r(r, { closeAllPanels: i = () => {}, isMenuOpen: a = e(() => !1), isMobileWidth: o = t(!1), resetSearch: s = () => {}, toggleMenu: c = () => {} }) {
	let l = n(r, "isBodyFocusAfterClick"), u = n(r, "onlyMobile"), d = t(!1), f = () => {
		l.value && (document.body.hasAttribute("tabindex") ? document.body.focus() : (document.body.setAttribute("tabindex", "-1"), document.body.focus(), document.body.removeAttribute("tabindex")));
	};
	return {
		clickMenuLink: ({ ctrlKey: e = !1, isPanelMain: t = !1 } = {}) => {
			d.value = !0, s(), f(), (!a.value || t) && i(), (o.value || u.value) && !e && c({ isOpen: !1 });
		},
		isMenuLinkClicked: d
	};
}
//#endregion
export { r as default };
