import e from "../../../compositionAPI/FocusByDestroyAPI.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { isUndefined as i } from "lodash-es";
//#region src/AMenu/AMenuButtonToggle/compositionAPI/ToggleAPI.js
var a = n({});
function o(n) {
	let o = r(n, "buttonToggleProps"), s = r(n, "canChangeBodyClass"), c = r(n, "menuId"), { setFocusByDestroy: l } = e(n), u = () => {
		s.value && (document.body.classList.add("a_menu__wrapper_open"), document.body.classList.remove("a_menu__wrapper_close")), a.value[c.value] = !0;
	}, d = () => {
		s.value && (document.body.classList.add("a_menu__wrapper_close"), document.body.classList.remove("a_menu__wrapper_open")), a.value[c.value] = !1;
	}, f = () => {
		s.value && (document.body.classList.remove("a_menu__wrapper_close"), document.body.classList.remove("a_menu__wrapper_open"));
	}, p = ({ isOpen: e } = {}) => {
		i(e) ? a.value[c.value] ? d() : u() : e ? u() : d();
	}, m = t(() => a.value[c.value]);
	return {
		btnToggleTitle: t(() => a.value[c.value] ? "_A_MENU_2_BTN_CLOSE_" : "_A_MENU_2_BTN_OPEN_"),
		closeMenu: d,
		isMenuOpen: m,
		removeBodyClasses: f,
		toggleMenu: p,
		toggleMenuObButton: () => {
			p(), setTimeout(() => {
				if (m.value) {
					let e = o.value?.id || `${c.value}__btn_toggle`, t = document.querySelector(`#${e}`);
					t && t.focus();
				} else l();
			});
		}
	};
}
//#endregion
export { o as default };
