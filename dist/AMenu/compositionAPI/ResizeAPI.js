import e from "../../utils/EventBus.js";
import t from "../../compositionAPI/AMobileAPI.js";
import { nextTick as n, ref as r, toRef as i } from "vue";
//#region src/AMenu/compositionAPI/ResizeAPI.js
function a(a, { removeListenerForKeydownMobile: o = () => {}, toggleMenu: s = () => {} }) {
	let c = i(a, "isMenuOpenInitial"), l = i(a, "onlyMobile"), u = r(!1), { isMobileWidth: d } = t(), f = (e) => {
		l.value || (e ? s({ isOpen: !1 }) : (s({ isOpen: c.value }), o()));
	};
	return {
		destroyEventBusUpdateViewOnResize: () => {
			l.value || e.$off("updateViewOnResize", f);
		},
		initEventBusUpdateViewOnResize: () => {
			l.value || e.$on("updateViewOnResize", f);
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
//#endregion
export { a as default };
