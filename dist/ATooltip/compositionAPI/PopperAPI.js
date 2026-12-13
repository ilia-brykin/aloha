import e from "../../utils/EventBus.js";
import t from "../../compositionAPI/AFloatingAPI.js";
import { ref as n, toRef as r } from "vue";
//#region src/ATooltip/compositionAPI/PopperAPI.js
function i(i) {
	let a = r(i, "timeClose"), o = n(void 0), s = n(!1), c = n(void 0), l = n(void 0), u = n(void 0), d = () => o.value?.$el || o.value, { isFloatingStarted: f, startFloating: p, stopFloating: m } = t(i, {}, {
		arrowRef: l,
		floatingRef: u,
		getReference: d,
		onReferenceHidden: () => E()
	}), h = (e) => {
		e.key === "Escape" && s.value && (e.stopPropagation(), E());
	}, g = () => {
		document.addEventListener("keydown", h, !0);
	}, _ = () => {
		document.removeEventListener("keydown", h, !0);
	}, v = () => {
		e.$on("closeHtmlTitle", E);
	}, y = () => {
		e.$off("closeHtmlTitle", E);
	}, b = () => {
		m();
	}, x = () => {
		c.value = setTimeout(() => {
			E();
		}, a.value);
	}, S = () => {
		s.value ? clearTimeout(c.value) : s.value = !0;
	}, C = () => {
		!f() && d() && u.value && (p(), e.$emit("closeHtmlTitle"), v(), g());
	}, w = () => {
		clearTimeout(c.value);
	}, T = () => {
		x();
	};
	function E() {
		clearTimeout(c.value), b(), y(), _(), s.value = !1;
	}
	return {
		closeTitle: E,
		closeTitleWithTimer: x,
		componentRef: o,
		isTitleVisible: s,
		mouseEnterTooltip: w,
		mouseLeaveTooltip: T,
		showTitle: S,
		startPopper: C,
		titleArrowRef: l,
		titleRef: u
	};
}
//#endregion
export { i as default };
