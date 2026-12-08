import { formatDate as e, parseDateByFormat as t } from "../../../utils/utilsDate.js";
import { formatDate as n, isDateObject as r, isPlainObject as i, isValidDate as a, isValidRangeDate as o, parseDate as s } from "../utils/index.js";
import { computed as c, nextTick as l, ref as u, toRef as d } from "vue";
//#region src/ui/ADatepicker/compositionAPI/EventsAPI.js
function f(f, { emit: p }, { calendarPanelRef: m = u(void 0), changeModel: h = () => {}, closePopover: g = () => {}, formatLocal: _ = c(() => ""), formatSaveLocal: v = c(() => ""), initCalendar: y = () => {}, setCloseFocus: b = () => {} }) {
	let x = d(f, "range"), S = d(f, "rangeSeparator"), C = d(f, "confirm"), w = d(f, "disabled"), T = d(f, "modelValue"), E = d(f, "editable"), D = d(f, "maxDate"), ee = d(f, "minDate"), O = d(f, "type"), k = d(f, "locale"), A = u(null), j = u(null), M = () => {
		A.value = x.value ? [null, null] : null;
	}, N = (e) => !!s(e, _.value, v.value, k.value), P = (n) => {
		try {
			let r = t(n, v.value, { locale: k.value });
			return r ? e(r, _.value, { locale: k.value }) : "";
		} catch {
			return "";
		}
	}, F = (e) => {
		try {
			return !!t(e, v.value);
		} catch {
			return !1;
		}
	}, I = (e) => Array.isArray(e) && e.length === 2 && F(e[0]) && F(e[1]), L = (e) => i(_.value) && typeof _.value.stringify == "function" ? _.value.stringify(e) : n(e, _.value, k.value), R = c(() => j.value === null ? x.value ? I(T.value) ? `${P(T.value[0])} ${S.value} ${P(T.value[1])}` : "" : N(T.value) ? P(T.value) : "" : j.value), z = (e, t) => r(e) && r(t) && e.getTime() === t.getTime(), B = (e, t) => Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((e, n) => z(e, t[n])), V = (e) => {
		let t = x.value ? o(A.value) ? A.value.map((e) => n(e, v.value)) : [] : n(A.value, v.value);
		h({ model: t }), p(e, t);
	}, H = (e = !1) => C.value && !e || w.value || (x.value ? B(T.value, A.value) : z(T.value, A.value)) ? !1 : (V("change"), !0), U = (e) => {
		e && e.stopPropagation();
		let t = x.value ? [null, null] : null;
		A.value = t, H(!0), p("clear");
	}, W = (e) => {
		A.value = e, H() && g(), b();
	}, G = (e, t) => {
		A.value = e, H() && t && g(), t && b();
	}, K = u(0), q = (e) => new Date(e).setHours(0, 0, 0, 0), J = u(void 0), Y = (e) => {
		let [t, n] = A.value || [], r = !!t && !n, i = r && q(e) < q(t);
		K.value = r && !i ? 1 : 0, J.value = void 0, r ? A.value = i ? [e, t] : [t, e] : A.value = [e, null], r && H() && O.value !== "datetime" && (g(), b());
	}, te = (e, t, n) => {
		if (n) {
			Y(e);
			return;
		}
		let r = [...A.value || [null, null]];
		r[K.value] = e, A.value = r, o(r) && H() && t && g(), t && b();
	}, ne = (e) => i(_.value) && typeof _.value.parse == "function" ? _.value.parse(e) : s(e, _.value, v.value, k.value), X = (n) => {
		try {
			let r = t(n, _.value, { locale: k.value });
			return r ? e(r) : null;
		} catch {
			return null;
		}
	}, Z = (n) => {
		try {
			let r = t(n, v.value);
			return r ? e(r) : null;
		} catch {
			return null;
		}
	}, Q = (e) => {
		if (!e) return null;
		let t = new Date(e);
		return O.value === "year" ? new Date(t.getFullYear(), 0).getTime() : O.value === "month" ? new Date(t.getFullYear(), t.getMonth()).getTime() : t.getTime();
	}, re = (e) => {
		let t = new Date(e).getTime(), n = Q(ee.value), r = Q(D.value);
		return !!(n && t < n || r && t > r);
	}, $ = () => {
		if (E.value && j.value !== null) {
			let t = R.value, n = m.value?.isDisabledTime || re;
			if (!t) {
				U();
				return;
			}
			if (x.value) {
				let e = t.split(S.value).map((e) => e.trim());
				if (e.length === 2) {
					let t = X(e[0]), r = X(e[1]);
					if (o([t, r]) && !n(t, null, r) && !n(r, t, null)) {
						A.value = [t, r], H(!0), g();
						return;
					}
				}
				p("inputError", t);
				return;
			}
			O.value === "time" && (t = `${e(/* @__PURE__ */ new Date(), "DD.MM.YYYY")} ${t}`);
			let r = X(t);
			if (r && !n(r, null, null)) {
				A.value = r, H(!0), g();
				return;
			}
			p("inputError", t);
		}
	}, ie = () => {
		m.value ? m.value.setFocusToActivePanelFromParent() : (y(), l().then(() => {
			m.value?.setFocusToActivePanelFromParent();
		}));
	};
	return {
		clearDate: U,
		confirmDate: () => {
			(x.value ? o(A.value) : a(A.value)) && H(!0), V("confirm"), g();
		},
		currentValue: A,
		emitDate: V,
		handleChange: $,
		handleInput: (e) => {
			j.value = e.target.value;
		},
		handleKeydown: (e) => {
			e.key === "Tab" || e.key === "Enter" ? ($(), j.value = null, g()) : (e.key === "ArrowUp" || e.key === "ArrowDown") && (ie(), e.stopPropagation(), e.preventDefault());
		},
		initCurrentValue: M,
		onModelValueChange: (e) => {
			x.value ? A.value = I(e) ? e.map(Z) : [null, null] : A.value = F(e) ? Z(e) : null;
		},
		parse: ne,
		selectDate: W,
		rangeHover: J,
		rangeTarget: K,
		selectRangeDate: Y,
		selectRangeTime: te,
		selectTime: G,
		stringify: L,
		text: R,
		updateDate: H,
		userInput: j
	};
}
//#endregion
export { f as default };
