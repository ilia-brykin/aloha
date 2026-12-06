import { isBrowser as e } from "./isBrowser.js";
import { focusableSelector as t } from "../const/AFocusableElements.js";
//#region src/utils/utilsDOM.js
function n({ element: t, isMiddleOfScreen: n = !0, behavior: r = "smooth" }) {
	e() && (n ? window.scroll({
		top: t.offsetTop - window.innerHeight / 2,
		behavior: r
	}) : t.scrollIntoView());
}
function r({ element: n, selector: r }) {
	if (!e()) return;
	let i = n || document.querySelector(r);
	if (i) {
		if (i.matches(t)) {
			i.focus();
			return;
		}
		let e = i.hasAttribute("tabindex"), n = () => i.removeAttribute("tabindex");
		e || (i.setAttribute("tabindex", "-1"), i.addEventListener("blur", n, { once: !0 })), i.focus(), !e && document.activeElement !== i && (i.removeEventListener("blur", n), n());
	}
}
function i(e) {
	if (!e?.getBoundingClientRect) return !1;
	let t = e.getBoundingClientRect();
	return t.width > 0 && t.height > 0;
}
function a({ element: n } = {}) {
	if (!e()) return;
	let r = document.querySelectorAll(t), a = n || document.activeElement, o = Array.from(r).indexOf(a);
	if (o !== -1) {
		let e = o + 1;
		e >= r.length && (e = 0);
		let t = r[e];
		for (; e < r.length && !i(t);) e++, e >= r.length && (e = 0), t = r[e];
		e < r.length && t.focus();
	}
}
function o({ element: n } = {}) {
	if (!e()) return;
	let r = document.querySelectorAll(t), a = n || document.activeElement, o = Array.from(r).indexOf(a);
	if (o !== -1) {
		let e = o - 1;
		e < 0 && (e = r.length - 1);
		let t = r[e];
		for (; e >= 0 && !i(t);) e--, e < 0 && (e = r.length - 1), t = r[e];
		e >= 0 && t.focus();
	}
}
function s({ element: e }) {
	if (e.id) return `#${e.id}`;
	let t = [];
	for (; e;) {
		let n = e.tagName;
		n === "BODY" || n === "HTML" ? t.unshift(n) : t.unshift(e.className ? `${n}.${e.className.replace(/\s+/g, ".")}` : n);
		let r = parent.children;
		r?.length && r.length > 1 && (t[0] += `:nth-child(${Array.prototype.indexOf.call(r, e) + 1})`), e = e.parentElement;
	}
	return t.join(" > ");
}
//#endregion
export { s as getUniqueSelector, n as scrollToElement, r as setFocusToElement, a as setFocusToNextFocusableElement, o as setFocusToPreviousFocusableElement };
