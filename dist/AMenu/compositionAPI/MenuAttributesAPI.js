import e from "../../compositionAPI/AMobileAPI.js";
import { computed as t, ref as n, toRef as r } from "vue";
//#region src/AMenu/compositionAPI/MenuAttributesAPI.js
function i(i, { isMenuOpen: a = n(!1), toggleMenu: o = () => {} }) {
	let s = r(i, "isBlockerClickable"), c = r(i, "menuId"), l = r(i, "onlyMobile"), { isMobileWidth: u } = e(), d = t(() => u.value || l.value ? {
		role: "dialog",
		"aria-modal": !0
	} : {}), f = t(() => `${c.value}_header`);
	return {
		attributesMenuClick: t(() => {
			let e = {};
			return s.value && !a.value && (e.onClick = () => o({ isOpen: !0 }), e.class = "a_menu a_menu_clickable"), e;
		}),
		attributesMobile: d,
		headerId: f
	};
}
//#endregion
export { i as default };
