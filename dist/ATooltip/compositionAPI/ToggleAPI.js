import { ref as e, toRef as t } from "vue";
//#region src/ATooltip/compositionAPI/ToggleAPI.js
function n(n, { showTitle: r = () => {}, closeTitle: i = () => {}, closeTitleWithTimer: a = () => {} }) {
	let o = t(n, "isHide"), s = t(n, "timeOpen"), c = e(void 0), l = e(!1), u = e(!1), d, f = () => {
		clearTimeout(d), d = void 0;
	};
	return {
		clearTimerOpen: f,
		focusedElement: c,
		onFocusin: (e) => {
			l.value = !0, c.value = e.target, !o.value && (f(), r());
		},
		onFocusout: (e) => {
			e.currentTarget?.contains(e.relatedTarget) || (l.value = !1, c.value = void 0, u.value || i());
		},
		onMouseenter: () => {
			u.value = !0, !o.value && (f(), s.value > 0 ? d = setTimeout(r, s.value) : r());
		},
		onMouseleave: () => {
			u.value = !1, f(), l.value || a();
		}
	};
}
//#endregion
export { n as default };
