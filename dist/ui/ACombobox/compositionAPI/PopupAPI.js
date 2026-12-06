import e from "../../../compositionAPI/AMobileAPI.js";
import { isReferenceHidden as t } from "../../../utils/isReferenceHidden.js";
import { computed as n, nextTick as r, onBeforeUnmount as i, ref as a, toRef as o, watch as s } from "vue";
import { autoUpdate as c, computePosition as l, flip as u, offset as d, shift as f, size as p } from "@floating-ui/vue";
//#region src/ui/ACombobox/compositionAPI/PopupAPI.js
function m(m, { inputRef: h = a(void 0), isMounted: g = a(!1), isPopupVisible: _ = n(() => !1), onReferenceHidden: v = () => {}, popupRef: y = a(void 0) }) {
	let b = o(m, "inBody"), x = o(m, "isCloseByButtonInvisibleInViewport"), S = o(m, "isBottomSheetOnMobile"), { isMobileWidth: C } = e(), w = n(() => !!(S.value && C.value)), T = n(() => g.value && (b.value || w.value)), E = a(0), D, O, k = () => {
		let e = h.value, t = y.value;
		if (!w.value || !e || !t) return;
		let n = e.getBoundingClientRect().bottom - t.getBoundingClientRect().top + 8;
		n > 0 && window.scrollBy({ top: n });
	}, A = () => {
		let e = window.visualViewport;
		E.value = e ? Math.max(window.innerHeight - e.height - e.offsetTop, 0) : 0, r(k);
	}, j = () => {
		D?.(), D = void 0, window.visualViewport?.removeEventListener("resize", A), window.visualViewport?.removeEventListener("scroll", A), O?.disconnect(), O = void 0;
	};
	return s([
		_,
		w,
		T
	], () => {
		j();
		let e = h.value, n = y.value;
		_.value && e && n && (Object.assign(n.style, {
			left: "",
			top: "",
			width: "",
			maxHeight: ""
		}), w.value ? (A(), window.visualViewport?.addEventListener("resize", A), window.visualViewport?.addEventListener("scroll", A), typeof ResizeObserver < "u" && (O = new ResizeObserver(k), O.observe(n))) : T.value && (D = c(e, n, () => {
			l(e, n, {
				placement: "bottom-start",
				middleware: [
					d(4),
					u(),
					f({ padding: 8 }),
					p({ apply({ availableHeight: e, elements: t, rects: n }) {
						Object.assign(t.floating.style, {
							width: `${n.reference.width}px`,
							maxHeight: `${Math.max(e - 8, 120)}px`
						});
					} })
				]
			}).then(({ x: r, y: i }) => {
				y.value && (x.value && t(e, n) ? v() : Object.assign(y.value.style, {
					left: `${r}px`,
					top: `${i}px`
				}));
			});
		})));
	}, { flush: "post" }), i(j), {
		isSheet: w,
		isTeleported: T,
		sheetBottom: E
	};
}
//#endregion
export { m as default };
