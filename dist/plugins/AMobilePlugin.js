import { isBrowser as e } from "../utils/isBrowser.js";
import { isMobileWidth as t, mobileBreakpoint as n, setIsMobileWidth as r } from "../compositionAPI/AMobileAPI.js";
//#region src/plugins/AMobilePlugin.js
var i = { install: (i, { breakpoint: a } = {}) => {
	n.value = a, e() && (r(window.innerWidth <= n.value), window.addEventListener("resize", () => {
		window.innerWidth > n.value ? t.value && r(!1) : t.value || r(!0);
	}));
} };
//#endregion
export { i as default };
