import { getAutoplayHtmlId as e, prefersReducedMotion as t } from "../utils/utils.js";
import { computed as n, onBeforeUnmount as r, onMounted as i, ref as a, toRef as o, watch as s } from "vue";
//#region src/ACarousel/compositionAPI/AutoplayAPI.js
function c(c, { emit: l }, { activeIndex: u = n(() => -1), count: d = n(() => 0), isDisabledLocal: f = n(() => !1), toNextSlide: p = () => {} }) {
	let m = o(c, "autoplayInterval"), h = o(c, "autoplayPauseOnHover"), g = o(c, "autoplayShow"), _ = o(c, "autoplayStart"), v = o(c, "id"), y = o(c, "loop"), b = a(!1), x = a(!1), S, C = n(() => (g.value || _.value) && d.value > 1), w = n(() => b.value && !(h.value && x.value)), T = () => {
		S &&= (clearTimeout(S), void 0);
	}, E = () => {
		b.value || f.value || d.value <= 1 || (b.value = !0, l("play"));
	}, D = () => {
		b.value && (b.value = !1, T(), l("stop"));
	}, O = () => {
		b.value ? D() : E();
	}, k = () => {
		S = void 0, !y.value && u.value >= d.value - 1 ? D() : p();
	}, A = () => {
		T(), w.value && (S = setTimeout(k, m.value));
	}, j = (t) => {
		t.target?.id !== e({ parentId: v.value }) && D();
	}, M = () => {
		x.value = !0;
	}, N = () => {
		x.value = !1;
	}, P = n(() => b.value ? "off" : "polite");
	return s([
		w,
		u,
		m
	], A), s(_, (e) => {
		e ? E() : D();
	}), s([f, d], () => {
		(f.value || d.value <= 1) && D();
	}), i(() => {
		_.value && !t() && E();
	}), r(() => {
		T();
	}), {
		ariaLive: P,
		isAutoplayAvailable: C,
		isPlaying: b,
		onFocusin: j,
		onMouseenter: M,
		onMouseleave: N,
		play: E,
		stop: D,
		toggleAutoplay: O
	};
}
//#endregion
export { c as default };
