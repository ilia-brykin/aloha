import { AKeyId as e } from "../../const/AKeys.js";
import { getTabHtmlId as t, prefersReducedMotion as n } from "../utils/utils.js";
import { setFocusToElement as r } from "../../utils/utilsDOM.js";
import { computed as i, nextTick as a, ref as o, toRef as s, watch as c } from "vue";
import { findIndex as l, isNil as u } from "lodash-es";
//#region src/ACarousel/compositionAPI/ActiveAPI.js
var d = 1500;
function f(f, { emit: p }, { count: m = i(() => 0), dataLocal: h = i(() => []), isDisabledLocal: g = i(() => !1) }) {
	let _ = s(f, "id"), v = s(f, "loop"), y = s(f, "modelValue"), b = s(f, "transition"), x = s(f, "type"), S = o(void 0), C = o(void 0), w = o("next"), T, E = i(() => l(h.value, [e, S.value])), D = i(() => h.value[E.value]), O = i(() => E.value !== -1), k = i(() => m.value <= 1 ? !1 : v.value || E.value > 0), A = i(() => m.value <= 1 ? !1 : v.value || E.value < m.value - 1), j = () => b.value !== "none" && x.value !== "card" && !n(), M = () => {
		T &&= (clearTimeout(T), void 0), C.value = void 0;
	}, N = ({ previousId: e }) => {
		M(), !u(e) && j() && (C.value = e, T = setTimeout(M, d));
	}, P = (t) => l(h.value, [e, t]), F = ({ id: e, direction: t, isModelUpdate: n = !0 }) => {
		let r = P(e);
		if (r === -1 || e === S.value) return !1;
		let i = S.value, a = D.value, o = E.value;
		return w.value = t || (r < o ? "previous" : "next"), N({ previousId: o === -1 ? void 0 : i }), S.value = e, p("change", {
			id: e,
			item: D.value,
			previousId: i,
			previousItem: a
		}), n && p("update:modelValue", e), !0;
	}, I = ({ index: e }) => {
		a(() => {
			r({ selector: `#${t({
				parentId: _.value,
				index: e
			})}` });
		});
	}, L = ({ index: t, direction: n, withFocus: r }) => {
		let i = h.value[t];
		i && (F({
			id: i[e],
			direction: n
		}), r && I({ index: t }));
	};
	return c(y, (e) => {
		u(e) || e === S.value || F({
			id: e,
			isModelUpdate: !1
		});
	}), c(O, (t) => {
		t || (m.value ? F({
			id: h.value[0][e],
			direction: "previous"
		}) : S.value = void 0);
	}), {
		activeId: S,
		activeIndex: E,
		activeItem: D,
		canGoNext: A,
		canGoPrevious: k,
		changeActiveId: ({ id: e }) => {
			g.value || F({ id: e });
		},
		clearLeaving: M,
		initActiveId: () => {
			let t = !u(y.value);
			t && P(y.value) !== -1 ? S.value = y.value : (S.value = h.value[0]?.[e], t && !u(S.value) && p("update:modelValue", S.value)), p("init", {
				id: S.value,
				item: D.value
			});
		},
		leavingId: C,
		setActiveItem: (e) => F({ id: e }),
		slideDirection: w,
		toFirstSlide: ({ withFocus: e } = {}) => {
			L({
				index: 0,
				direction: "previous",
				withFocus: e
			});
		},
		toLastSlide: ({ withFocus: e } = {}) => {
			L({
				index: m.value - 1,
				direction: "next",
				withFocus: e
			});
		},
		toNextSlide: ({ withFocus: e } = {}) => {
			if (!A.value) return;
			let t = E.value === -1 || E.value >= m.value - 1 ? 0 : E.value + 1;
			L({
				index: t,
				direction: "next",
				withFocus: e
			});
		},
		toPreviousSlide: ({ withFocus: e } = {}) => {
			if (!k.value) return;
			let t = E.value <= 0 ? m.value - 1 : E.value - 1;
			L({
				index: t,
				direction: "previous",
				withFocus: e
			});
		}
	};
}
//#endregion
export { f as default };
