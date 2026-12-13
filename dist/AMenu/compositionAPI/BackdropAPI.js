import { computed as e, ref as t, toRef as n } from "vue";
//#region src/AMenu/compositionAPI/BackdropAPI.js
function r(r, { isMenuOpen: i = e(() => !1), isMobileWidth: a = t(void 0), toggleMenu: o = () => {} }) {
	let s = n(r, "isBackdropMobileClickable"), c = n(r, "onlyMobile"), l = n(r, "useBackdropMobile"), u = e(() => l.value && i.value && (a.value || c.value)), d = () => {
		o({ isOpen: !1 });
	};
	return {
		clickAttributesBackdrop: e(() => s.value ? { onClick: d } : {}),
		isBackdropVisible: u
	};
}
//#endregion
export { r as default };
