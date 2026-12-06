import { isBrowser as e } from "../../utils/isBrowser.js";
//#region src/ACarousel/utils/utils.js
function t() {
	return !e() || !window.matchMedia ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function n({ parentId: e, index: t }) {
	return `${e}_tab_${t + 1}`;
}
function r({ parentId: e, index: t }) {
	return `${e}_item_${t + 1}`;
}
function i({ parentId: e }) {
	return `${e}_autoplay`;
}
//#endregion
export { i as getAutoplayHtmlId, r as getItemHtmlId, n as getTabHtmlId, t as prefersReducedMotion };
