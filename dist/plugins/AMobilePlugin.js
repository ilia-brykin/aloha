import { isMobileWidth as e, mobileBreakpoint as t, setIsMobileWidth as n } from "../compositionAPI/AMobileAPI.js";
import { isBrowser as r } from "../utils/isBrowser.js";
// src/plugins/AMobilePlugin.js
var i = { install: (i, { breakpoint: a } = {}) => {
	t.value = a, r() && (n(window.innerWidth <= t.value), window.addEventListener("resize", () => {
		window.innerWidth > t.value ? e.value && n(!1) : e.value || n(!0);
	}));
} };
export { i as default };
