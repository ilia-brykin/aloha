import e from "../utils/EventBus.js";
import { isBrowser as t } from "../utils/isBrowser.js";
import { ref as n } from "vue";
//#region src/compositionAPI/AMobileAPI.js
var r = n(void 0), i = n(void 0);
function a(n) {
	r.value = n, e.$emit("updateViewOnResize", n), t() && (n ? document.body.classList.add("a_mobile") : document.body.classList.remove("a_mobile"));
}
function o() {
	return {
		isMobileWidth: r,
		mobileBreakpoint: i,
		setIsMobileWidth: a
	};
}
//#endregion
export { o as default, r as isMobileWidth, i as mobileBreakpoint, a as setIsMobileWidth };
