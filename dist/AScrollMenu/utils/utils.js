import { isBrowser as e } from "../../utils/isBrowser.js";
//#region src/AScrollMenu/utils/utils.js
function t(t, n) {
	if (e()) return t ? typeof t == "string" ? document.querySelector(t) || n : t : n;
}
function n(e) {
	return `${e}`.toLocaleLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, "_").replace(/^_+|_+$/g, "");
}
function r(e, t) {
	let n = e;
	for (; n && n !== t?.parentElement;) {
		if (n.hidden || globalThis.getComputedStyle(n).display === "none") return !0;
		n = n.parentElement;
	}
	return !1;
}
function i(e) {
	let t = e.cloneNode(!0);
	return t.querySelectorAll(".a_sr_only").forEach((e) => e.remove()), t.querySelectorAll("*").forEach((e) => {
		e.previousSibling && /^\s*\(/.test(e.textContent) && e.before(" ");
	}), `${t.textContent}`.replace(/\s+/g, " ").trim();
}
function a(e) {
	let t = [];
	return e.forEach((e) => {
		(!e.divider || t.length && !t[t.length - 1].divider) && t.push(e);
	}), t.length && t[t.length - 1].divider && t.pop(), t;
}
function o(e) {
	let t = /^h([1-6])$/i.exec(e.tagName);
	return t ? Number(t[1]) : 2;
}
function s(t, n) {
	if (e() && t) return (n || document).querySelector(`[id="${`${t}`.replace(/["\\]/g, "\\$&")}"]`) || document.getElementById(t);
}
function c() {
	return e() && typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
//#endregion
export { a as cleanDividers, s as getElementById, i as getLabel, o as getLevel, r as isElementHidden, c as isReducedMotion, t as resolveElement, n as slugify };
