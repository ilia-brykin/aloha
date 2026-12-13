import { getComponentOption as e } from "../../plugins/AComponentsPlugin.js";
import { ref as t } from "vue";
import { isNumber as n } from "lodash-es";
//#region src/AModal/compositionAPI/ModalStackAPI.js
var r = [
	".a_popup_container",
	".a_select_container",
	".a_notification_parent",
	".a_datepicker__popup",
	".a_color_picker__popup",
	"[aria-live]",
	"[data-a-not-inert]"
].join(", "), i = t([]), a = [];
function o(e) {
	return i.value.findIndex((t) => t.key === e);
}
function s(e) {
	let t = i.value[i.value.length - 1];
	return !!t && t.key === e;
}
function c() {
	a.forEach((e) => e.removeAttribute("inert")), a = [];
}
function l() {
	c();
	let e = i.value[i.value.length - 1];
	if (!e?.useInert) return;
	let t = e.getWrapper();
	t && Array.from(document.body.children).forEach((e) => {
		e.contains(t) || e.hasAttribute("inert") || e.matches(r) || e.tagName === "SCRIPT" || e.tagName === "STYLE" || (e.setAttribute("inert", ""), a.push(e));
	});
}
function u() {
	let t = e("AModal", "scrollbarCompensation", "auto");
	return t === "auto" ? `${Math.max(window.innerWidth - document.documentElement.clientWidth, 0)}px` : n(t) ? `${t}px` : t || "0px";
}
function d() {
	let e = i.value.length > 0, t = document.body;
	if (e && !t.classList.contains("a_modal_open")) {
		let e = parseFloat(getComputedStyle(t).paddingRight) || 0;
		t.style.setProperty("--a_scrollbar_width", `calc(${e}px + ${u()})`);
	} else e || t.style.removeProperty("--a_scrollbar_width");
	t.classList.toggle("a_modal_open", e), l();
}
function f({ key: e, getWrapper: t, useInert: n }) {
	o(e) === -1 && (i.value = [...i.value, {
		key: e,
		getWrapper: t,
		useInert: n
	}]), d();
}
function p(e) {
	i.value = i.value.filter((t) => t.key !== e), d();
}
//#endregion
export { f as addModal, o as getModalPosition, u as getScrollbarCompensation, s as isTopModal, p as removeModal };
