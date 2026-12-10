import { getTabHtmlId as e, prefersReducedMotion as t } from "../utils/utils.js";
import { AKeyId as n } from "../../const/AKeys.js";
import { setFocusToElement as r } from "../../utils/utilsDOM.js";
import { computed as i, nextTick as a, ref as o, toRef as s, watch as c } from "vue";
import { findIndex as l, isNil as u } from "lodash-es";
// src/ACarousel/compositionAPI/ActiveAPI.js
var d = 1500;
function f(f, { emit: p }, { count: m = i(() => 0), dataLocal: h = i(() => []), isDisabledLocal: g = i(() => !1) }) {
	let _ = s(f, "id"), v = s(f, "loop"), y = s(f, "modelValue"), b = s(f, "transition"), x = s(f, "type"), S = o(void 0), C = o(void 0), w = o("next"), T, E = i(() => l(h.value, [n, S.value])), D = i(() => h.value[E.value]), O = i(() => E.value !== -1), k = i(() => m.value <= 1 ? !1 : v.value || E.value > 0), A = i(() => m.value <= 1 ? !1 : v.value || E.value < m.value - 1), j = () => b.value !== "none" && x.value !== "card" && !t(), M = () => {
		T &&= (clearTimeout(T), void 0), C.value = void 0;
	}, N = ({ previousId: e }) => {
		M(), !u(e) && j() && (C.value = e, T = setTimeout(M, d));
	}, P = (e) => l(h.value, [n, e]), F = ({ id: e, direction: t, isModelUpdate: n = !0 }) => {
		let r = P(e);
		if (r === -1 || e === S.value) return !1;
		let i = S.value, a = D.value, o = E.value;
		return w.value = t || (r < o ? "previous" : "next"), N({ previousId: o === -1 ? void 0 : i }), S.value = e, p("change", {
			id: e,
			item: D.value,
			previousId: i,
			previousItem: a
		}), n && p("update:modelValue", e), !0;
	}, I = ({ index: t }) => {
		a(() => {
			r({ selector: `#${e({
				parentId: _.value,
				index: t
			})}` });
		});
	}, L = ({ index: e, direction: t, withFocus: r }) => {
		let i = h.value[e];
		i && (F({
			id: i[n],
			direction: t
		}), r && I({ index: e }));
	};
	return c(y, (e) => {
		u(e) || e === S.value || F({
			id: e,
			isModelUpdate: !1
		});
	}), c(O, (e) => {
		e || (m.value ? F({
			id: h.value[0][n],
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
			let e = !u(y.value);
			e && P(y.value) !== -1 ? S.value = y.value : (S.value = h.value[0]?.[n], e && !u(S.value) && p("update:modelValue", S.value)), p("init", {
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
export { f as default };
