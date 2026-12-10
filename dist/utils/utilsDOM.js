import { focusableSelector as e } from "../const/AFocusableElements.js";
import { isBrowser as t } from "./isBrowser.js";
// src/utils/utilsDOM.js
function n({ element: e, isMiddleOfScreen: n = !0, behavior: r = "smooth" }) {
	t() && (n ? window.scroll({
		top: e.offsetTop - window.innerHeight / 2,
		behavior: r
	}) : e.scrollIntoView());
}
function r({ element: n, selector: r }) {
	if (!t()) return;
	let i = n || document.querySelector(r);
	if (i) {
		if (i.matches(e)) {
			i.focus();
			return;
		}
		let t = i.hasAttribute("tabindex"), n = () => i.removeAttribute("tabindex");
		t || (i.setAttribute("tabindex", "-1"), i.addEventListener("blur", n, { once: !0 })), i.focus(), !t && document.activeElement !== i && (i.removeEventListener("blur", n), n());
	}
}
function i(e) {
	if (!e?.getBoundingClientRect) return !1;
	let t = e.getBoundingClientRect();
	return t.width > 0 && t.height > 0;
}
function a({ element: n } = {}) {
	if (!t()) return;
	let r = document.querySelectorAll(e), a = n || document.activeElement, o = Array.from(r).indexOf(a);
	if (o !== -1) {
		let e = o + 1;
		e >= r.length && (e = 0);
		let t = r[e];
		for (; e < r.length && !i(t);) e++, e >= r.length && (e = 0), t = r[e];
		e < r.length && t.focus();
	}
}
function o({ element: n } = {}) {
	if (!t()) return;
	let r = document.querySelectorAll(e), a = n || document.activeElement, o = Array.from(r).indexOf(a);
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
export { s as getUniqueSelector, n as scrollToElement, r as setFocusToElement, a as setFocusToNextFocusableElement, o as setFocusToPreviousFocusableElement };
