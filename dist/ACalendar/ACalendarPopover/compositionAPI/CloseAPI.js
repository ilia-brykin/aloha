import { nextTick as e, onBeforeUnmount as t, onMounted as n, toRef as r } from "vue";
//#region src/ACalendar/ACalendarPopover/compositionAPI/CloseAPI.js
function i(i, { emit: a, popoverRef: o }) {
	let s = r(i, "anchor"), c = ({ isFocusAnchor: e = !0 } = {}) => {
		a("close", { isFocusAnchor: e });
	}, l = (e) => {
		e.key === "Escape" && (e.stopPropagation(), c());
	}, u = (e) => {
		!o.value?.contains(e.target) && !s.value?.contains(e.target) && c({ isFocusAnchor: !1 });
	};
	return n(async () => {
		document.addEventListener("pointerdown", u, !0), await e(), o.value?.focus();
	}), t(() => {
		document.removeEventListener("pointerdown", u, !0);
	}), {
		close: c,
		onKeydown: l
	};
}
//#endregion
export { i as default };
