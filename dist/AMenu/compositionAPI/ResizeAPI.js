import e from "../../compositionAPI/AMobileAPI.js";
import t from "../../utils/EventBus.js";
import { nextTick as n, ref as r, toRef as i } from "vue";
// src/AMenu/compositionAPI/ResizeAPI.js
function a(a, { removeListenerForKeydownMobile: o = () => {}, toggleMenu: s = () => {} }) {
	let c = i(a, "isMenuOpenInitial"), l = i(a, "onlyMobile"), u = r(!1), { isMobileWidth: d } = e(), f = (e) => {
		l.value || (e ? s({ isOpen: !1 }) : (s({ isOpen: c.value }), o()));
	};
	return {
		destroyEventBusUpdateViewOnResize: () => {
			l.value || t.$off("updateViewOnResize", f);
		},
		initEventBusUpdateViewOnResize: () => {
			l.value || t.$on("updateViewOnResize", f);
		},
		initMenuOpenOrClose: () => {
			l.value ? u.value = !0 : (d.value ? s({ isOpen: !1 }) : s({ isOpen: c.value }), n().then(() => {
				u.value = !0;
			}));
		},
		isMenuInitialized: u,
		isMobileWidth: d
	};
}
export { a as default };
