import { formatDate as e, parseDateByFormat as t } from "../../../utils/utilsDate.js";
import { formatDate as n, isDateObject as r, isPlainObject as i, isValidDate as a, isValidRangeDate as o, parseDate as s } from "../utils/index.js";
import { computed as c, nextTick as l, ref as u, toRef as d } from "vue";
//#region src/ui/ADatepicker/compositionAPI/EventsAPI.js
function f(f, { emit: p }, { calendarPanelRef: m = u(void 0), changeModel: h = () => {}, closePopover: g = () => {}, formatLocal: _ = c(() => ""), formatSaveLocal: v = c(() => ""), initCalendar: y = () => {}, setCloseFocus: b = () => {} }) {
	let x = d(f, "range"), S = d(f, "confirm"), C = d(f, "disabled"), w = d(f, "modelValue"), T = d(f, "editable"), E = d(f, "maxDate"), D = d(f, "minDate"), O = d(f, "type"), k = d(f, "locale"), A = u(null), j = u(null), ee = () => {
		A.value = x.value ? [null, null] : null;
	}, M = (e) => !!s(e, _.value, v.value, k.value), N = (n) => {
		try {
			let r = t(n, v.value, { locale: k.value });
			return r ? e(r, _.value, { locale: k.value }) : "";
		} catch {
			return "";
		}
	}, P = (e) => {
		try {
			return !!t(e, v.value);
		} catch {
			return !1;
		}
	}, F = (e) => i(_.value) && typeof _.value.stringify == "function" ? _.value.stringify(e) : n(e, _.value, k.value), I = c(() => j.value === null ? x.value ? "" : M(w.value) ? N(w.value) : "" : j.value), L = (e, t) => r(e) && r(t) && e.getTime() === t.getTime(), R = (e, t) => Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((e, n) => L(e, t[n])), z = (e) => {
		let t = x.value ? "" : n(A.value, v.value);
		h({ model: t }), p(e, t);
	}, B = (e = !1) => S.value && !e || C.value || (x.value ? R(w.value, A.value) : L(w.value, A.value)) ? !1 : (z("change"), !0), V = (e) => {
		e && e.stopPropagation();
		let t = x.value ? [null, null] : null;
		A.value = t, B(!0), p("clear");
	}, H = (e) => {
		A.value = e, B() && g(), b();
	}, U = (e, t) => {
		A.value = e, B() && t && g(), t && b();
	}, W = (e) => {
		A.value[0] = e, A.value[1] && B();
	}, G = (e) => {
		A.value[1] = e, A.value[0] && B();
	}, K = (e) => {
		W(e);
	}, q = (e) => {
		G(e);
	}, J = (e) => i(_.value) && typeof _.value.parse == "function" ? _.value.parse(e) : s(e, _.value, v.value, k.value), Y = (n) => {
		try {
			let r = t(n, _.value, { locale: k.value });
			return r ? e(r) : null;
		} catch {
			return null;
		}
	}, X = (n) => {
		try {
			let r = t(n, v.value);
			return r ? e(r) : null;
		} catch {
			return null;
		}
	}, Z = (e) => {
		if (!e) return null;
		let t = new Date(e);
		return O.value === "year" ? new Date(t.getFullYear(), 0).getTime() : O.value === "month" ? new Date(t.getFullYear(), t.getMonth()).getTime() : t.getTime();
	}, Q = (e) => {
		let t = new Date(e).getTime(), n = Z(D.value), r = Z(E.value);
		return !!(n && t < n || r && t > r);
	}, $ = () => {
		if (T.value && j.value !== null) {
			let t = I.value, n = m.value?.isDisabledTime || Q;
			if (!t) {
				V();
				return;
			}
			if (x.value) return;
			O.value === "time" && (t = `${e(/* @__PURE__ */ new Date(), "DD.MM.YYYY")} ${t}`);
			let r = Y(t);
			if (r && !n(r, null, null)) {
				A.value = r, B(!0), g();
				return;
			}
			p("inputError", t);
		}
	}, te = () => {
		m.value ? m.value.setFocusToActivePanelFromParent() : (y(), l().then(() => {
			m.value?.setFocusToActivePanelFromParent();
		}));
	};
	return {
		clearDate: V,
		confirmDate: () => {
			(x.value ? o(A.value) : a(A.value)) && B(!0), z("confirm"), g();
		},
		currentValue: A,
		emitDate: z,
		handleChange: $,
		handleInput: (e) => {
			j.value = e.target.value;
		},
		handleKeydown: (e) => {
			e.key === "Tab" || e.key === "Enter" ? ($(), j.value = null, g()) : (e.key === "ArrowUp" || e.key === "ArrowDown") && (te(), e.stopPropagation(), e.preventDefault());
		},
		initCurrentValue: ee,
		onModelValueChange: (e) => {
			x.value ? A.value = [null, null] : A.value = P(e) ? X(e) : null;
		},
		parse: J,
		selectDate: H,
		selectEndDate: G,
		selectEndTime: q,
		selectStartDate: W,
		selectStartTime: K,
		selectTime: U,
		stringify: F,
		text: I,
		updateDate: B,
		userInput: j
	};
}
//#endregion
export { f as default };
