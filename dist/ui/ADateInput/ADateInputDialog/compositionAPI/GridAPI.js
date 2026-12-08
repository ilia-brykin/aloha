import { addDays as e, addMonths as t, clampDate as n, compareByUnit as r, daysInMonth as i, endOfWeek as a, getMonthGrid as o, quarterToDate as s, startOfWeek as c, toIsoUnit as l, todayParts as u } from "../../utils/dateUtils.js";
import { computed as d, nextTick as f, ref as p, toRef as m, watch as h } from "vue";
import { chunk as g, isFunction as _ } from "lodash-es";
//#region src/ui/ADateInput/ADateInputDialog/compositionAPI/GridAPI.js
var v = 3, y = (e) => e.year * 12 + e.month - 1;
function b(b, { emit: x }, { gridRef: S = p(void 0) }) {
	let C = m(b, "firstDayOfWeek"), w = m(b, "inline"), T = m(b, "isDateDisabled"), E = m(b, "max"), D = m(b, "min"), ee = m(b, "months"), te = m(b, "rangeBackwards"), O = m(b, "rangeEnd"), k = m(b, "rangeIndex"), A = m(b, "rangeStart"), j = m(b, "selected"), M = m(b, "unit"), N = u(), P = p(j.value || n(N, D.value, E.value)), F = p(M.value === "week" ? "day" : M.value), I = d(() => F.value === "day" && M.value === "week" ? "week" : F.value), L = d(() => Math.max(1, Math.min(ee.value || 1, 2))), R = p({
		year: P.value.year,
		month: P.value.month,
		day: 1
	});
	h(P, (e) => {
		let n = y(e) - y(R.value);
		if (n < 0 || n > L.value - 1) {
			let r = n < 0 ? e : t(e, -(L.value - 1));
			R.value = {
				year: r.year,
				month: r.month,
				day: 1
			};
		}
	}, { flush: "sync" });
	let z = d(() => Math.floor(P.value.year / 12) * 12);
	h(j, (e) => {
		w.value && e && (P.value = e);
	});
	let B = d(() => Array.from({ length: L.value }, (e, n) => {
		let r = t(R.value, n);
		return {
			month: r,
			rows: o(r, C.value).map((e) => e.map((e) => L.value > 1 && e.month !== r.month ? null : e)).filter((e) => e.some(Boolean))
		};
	})), ne = d(() => F.value === "quarter" ? g([
		1,
		2,
		3,
		4
	].map((e) => s(P.value.year, e)), 2) : F.value === "month" ? g(Array.from({ length: 12 }, (e, t) => ({
		year: P.value.year,
		month: t + 1,
		day: 1
	})), v) : g(Array.from({ length: 12 }, (e, t) => ({
		year: z.value + t,
		month: 1,
		day: 1
	})), v)), V = (e, t = I.value) => D.value && r(e, D.value, t) < 0 || E.value && r(e, E.value, t) > 0 ? !0 : t === M.value && _(T.value) && !!T.value(l(e, t)), H = (e) => l(e, F.value), U = () => {
		f(() => {
			S.value?.querySelector(`[data-date="${H(P.value)}"]`)?.focus({ preventScroll: !0 });
		});
	}, W = (e) => {
		P.value = e, U();
	}, G = (e) => {
		P.value = t(P.value, e * {
			day: 1,
			month: 12,
			quarter: 12,
			year: 144
		}[F.value]);
	}, K = (e) => {
		P.value = t(P.value, e * 12);
	}, q = () => {
		F.value = F.value === "day" ? "month" : "year", U();
	}, J = (e, t) => ({
		...e,
		day: Math.min(t, i(e.year, e.month))
	}), Y = (e) => {
		x("select", M.value === "week" ? c(e, 1) : e);
	}, X = (e) => {
		V(e) || (I.value === M.value ? (w.value && (P.value = e), Y(e)) : (F.value === "year" ? (P.value = J({
			...e,
			month: P.value.month
		}, P.value.day), F.value = M.value === "quarter" ? "quarter" : "month") : (P.value = J(e, P.value.day), F.value = "day"), U()));
	}, Z = d(() => V(N, M.value)), re = () => {
		Z.value || Y(N);
	}, Q = p(null), $ = d(() => {
		let e = Q.value;
		return !e || F.value !== "day" ? null : k.value === 1 && A.value ? r(e, A.value, I.value) >= 0 ? [A.value, e] : te.value ? [e, A.value] : null : k.value === 0 && O.value && r(e, O.value, I.value) <= 0 ? [e, O.value] : null;
	}), ie = (e) => !!$.value && r(e, $.value[0], I.value) >= 0 && r(e, $.value[1], I.value) <= 0, ae = (n, r) => {
		let i = P.value, o = r ? -1 : 1;
		if (F.value === "day") return {
			ArrowLeft: () => e(i, -o),
			ArrowRight: () => e(i, o),
			ArrowUp: () => e(i, -7),
			ArrowDown: () => e(i, 7),
			Home: () => c(i, C.value),
			End: () => a(i, C.value),
			PageUp: () => t(i, n.shiftKey ? -12 : -1),
			PageDown: () => t(i, n.shiftKey ? 12 : 1)
		};
		let s = {
			month: 1,
			quarter: 3,
			year: 12
		}[F.value], l = F.value === "quarter" ? 2 : v, u = F.value === "quarter" ? 4 : 12, d = F.value === "year" ? {
			...i,
			year: z.value
		} : {
			...i,
			month: 1
		};
		return {
			ArrowLeft: () => t(i, -o * s),
			ArrowRight: () => t(i, o * s),
			ArrowUp: () => t(i, -l * s),
			ArrowDown: () => t(i, l * s),
			Home: () => J(d, i.day),
			End: () => J(t(d, (u - 1) * s), i.day),
			PageUp: () => t(i, -u * s),
			PageDown: () => t(i, u * s)
		};
	};
	return {
		cellUnit: I,
		changePage: G,
		changeYear: K,
		focusCell: U,
		focusDate: P,
		getCellIso: H,
		hoverDate: Q,
		isDisabled: V,
		isInPreview: ie,
		isTodayDisabled: Z,
		monthGrids: B,
		moveFocus: W,
		onGridKeydown: (e) => {
			let t = getComputedStyle(e.currentTarget).direction === "rtl", n = ae(e, t);
			n[e.key] ? (e.preventDefault(), W(n[e.key]()), Q.value = P.value) : (e.key === "Enter" || e.key === " ") && (e.preventDefault(), X(P.value));
		},
		pageStartYear: z,
		rows: ne,
		select: X,
		selectToday: re,
		showBiggerView: q,
		today: N,
		view: F
	};
}
//#endregion
export { b as default };
