import e from "../../../compositionAPI/AMobileAPI.js";
import t from "../../../compositionAPI/AFloatingAPI.js";
import { computed as n, nextTick as r, onBeforeUnmount as i, ref as a, toRef as o, watch as s } from "vue";
import { size as c } from "@floating-ui/vue";
//#region src/ui/ACombobox/compositionAPI/PopupAPI.js
function l(l, { inputRef: u = a(void 0), isMounted: d = a(!1), isPopupVisible: f = n(() => !1), onReferenceHidden: p = () => {}, popupRef: m = a(void 0) }) {
	let h = o(l, "inBody"), g = o(l, "isBottomSheetOnMobile"), { isMobileWidth: _ } = e(), v = n(() => !!(g.value && _.value)), y = n(() => d.value && (h.value || v.value)), b = a(0), x, { startFloating: S, stopFloating: C } = t(l, {}, {
		floatingRef: m,
		getReference: () => u.value,
		getMiddlewareAppend: () => [c({ apply({ availableHeight: e, elements: t, rects: n }) {
			Object.assign(t.floating.style, {
				width: `${n.reference.width}px`,
				maxHeight: `${Math.max(e - 8, 120)}px`
			});
		} })],
		onReferenceHidden: () => p()
	}), w = () => {
		let e = u.value, t = m.value;
		if (!v.value || !e || !t) return;
		let n = e.getBoundingClientRect().bottom - t.getBoundingClientRect().top + 8;
		n > 0 && window.scrollBy({ top: n });
	}, T = () => {
		let e = window.visualViewport;
		b.value = e ? Math.max(window.innerHeight - e.height - e.offsetTop, 0) : 0, r(w);
	}, E = () => {
		C(), window.visualViewport?.removeEventListener("resize", T), window.visualViewport?.removeEventListener("scroll", T), x?.disconnect(), x = void 0;
	};
	return s([
		f,
		v,
		y
	], () => {
		E();
		let e = u.value, t = m.value;
		f.value && e && t && (Object.assign(t.style, {
			left: "",
			top: "",
			width: "",
			maxHeight: ""
		}), v.value ? (T(), window.visualViewport?.addEventListener("resize", T), window.visualViewport?.addEventListener("scroll", T), typeof ResizeObserver < "u" && (x = new ResizeObserver(w), x.observe(t))) : y.value && S());
	}, { flush: "post" }), i(E), {
		isSheet: v,
		isTeleported: y,
		sheetBottom: b
	};
}
//#endregion
export { l as default };
