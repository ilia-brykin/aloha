import { addDays as e, addMonths as t, clampDate as n, compareByUnit as r, daysInMonth as i, endOfWeek as a, getMonthGrid as o, quarterToDate as s, startOfWeek as c, toIsoUnit as l, todayParts as u } from "../../utils/dateUtils.js";
import { computed as d, nextTick as ee, ref as f, toRef as p, watch as m } from "vue";
import { chunk as h, isFunction as te } from "lodash-es";
//#region src/ui/ADateInput/ADateInputDialog/compositionAPI/GridAPI.js
var g = 3, _ = (e) => e.year * 12 + e.month - 1;
function v(v, { emit: y }, { gridRef: b = f(void 0) }) {
	let x = p(v, "firstDayOfWeek"), S = p(v, "inline"), C = p(v, "isDateDisabled"), w = p(v, "max"), T = p(v, "min"), E = p(v, "months"), D = p(v, "rangeEnd"), O = p(v, "rangeIndex"), k = p(v, "rangeStart"), A = p(v, "selected"), j = p(v, "unit"), M = u(), N = f(A.value || n(M, T.value, w.value)), P = f(j.value === "week" ? "day" : j.value), F = d(() => P.value === "day" && j.value === "week" ? "week" : P.value), I = d(() => Math.max(1, Math.min(E.value || 1, 2))), L = f({
		year: N.value.year,
		month: N.value.month,
		day: 1
	});
	m(N, (e) => {
		let n = _(e) - _(L.value);
		if (n < 0 || n > I.value - 1) {
			let r = n < 0 ? e : t(e, -(I.value - 1));
			L.value = {
				year: r.year,
				month: r.month,
				day: 1
			};
		}
	}, { flush: "sync" });
	let R = d(() => Math.floor(N.value.year / 12) * 12);
	m(A, (e) => {
		S.value && e && (N.value = e);
	});
	let z = d(() => Array.from({ length: I.value }, (e, n) => {
		let r = t(L.value, n);
		return {
			month: r,
			rows: o(r, x.value).map((e) => e.map((e) => I.value > 1 && e.month !== r.month ? null : e)).filter((e) => e.some(Boolean))
		};
	})), B = d(() => P.value === "quarter" ? h([
		1,
		2,
		3,
		4
	].map((e) => s(N.value.year, e)), 2) : P.value === "month" ? h(Array.from({ length: 12 }, (e, t) => ({
		year: N.value.year,
		month: t + 1,
		day: 1
	})), g) : h(Array.from({ length: 12 }, (e, t) => ({
		year: R.value + t,
		month: 1,
		day: 1
	})), g)), V = (e, t = F.value) => T.value && r(e, T.value, t) < 0 || w.value && r(e, w.value, t) > 0 ? !0 : t === j.value && te(C.value) && !!C.value(l(e, t)), H = (e) => l(e, P.value), U = () => {
		ee(() => {
			b.value?.querySelector(`[data-date="${H(N.value)}"]`)?.focus({ preventScroll: !0 });
		});
	}, W = (e) => {
		N.value = e, U();
	}, G = (e) => {
		N.value = t(N.value, e * {
			day: 1,
			month: 12,
			quarter: 12,
			year: 144
		}[P.value]);
	}, K = (e) => {
		N.value = t(N.value, e * 12);
	}, q = () => {
		P.value = P.value === "day" ? "month" : "year", U();
	}, J = (e, t) => ({
		...e,
		day: Math.min(t, i(e.year, e.month))
	}), Y = (e) => {
		y("select", j.value === "week" ? c(e, 1) : e);
	}, X = (e) => {
		V(e) || (F.value === j.value ? (S.value && (N.value = e), Y(e)) : (P.value === "year" ? (N.value = J({
			...e,
			month: N.value.month
		}, N.value.day), P.value = j.value === "quarter" ? "quarter" : "month") : (N.value = J(e, N.value.day), P.value = "day"), U()));
	}, Z = d(() => V(M, j.value)), ne = () => {
		Z.value || Y(M);
	}, Q = f(null), $ = d(() => {
		let e = Q.value;
		return !e || P.value !== "day" ? null : O.value === 1 && k.value && r(e, k.value, F.value) >= 0 ? [k.value, e] : O.value === 0 && D.value && r(e, D.value, F.value) <= 0 ? [e, D.value] : null;
	}), re = (e) => !!$.value && r(e, $.value[0], F.value) >= 0 && r(e, $.value[1], F.value) <= 0, ie = (n, r) => {
		let i = N.value, o = r ? -1 : 1;
		if (P.value === "day") return {
			ArrowLeft: () => e(i, -o),
			ArrowRight: () => e(i, o),
			ArrowUp: () => e(i, -7),
			ArrowDown: () => e(i, 7),
			Home: () => c(i, x.value),
			End: () => a(i, x.value),
			PageUp: () => t(i, n.shiftKey ? -12 : -1),
			PageDown: () => t(i, n.shiftKey ? 12 : 1)
		};
		let s = {
			month: 1,
			quarter: 3,
			year: 12
		}[P.value], l = P.value === "quarter" ? 2 : g, u = P.value === "quarter" ? 4 : 12, d = P.value === "year" ? {
			...i,
			year: R.value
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
		cellUnit: F,
		changePage: G,
		changeYear: K,
		focusCell: U,
		focusDate: N,
		getCellIso: H,
		hoverDate: Q,
		isDisabled: V,
		isInPreview: re,
		isTodayDisabled: Z,
		monthGrids: z,
		moveFocus: W,
		onGridKeydown: (e) => {
			let t = getComputedStyle(e.currentTarget).direction === "rtl", n = ie(e, t);
			n[e.key] ? (e.preventDefault(), W(n[e.key]()), Q.value = N.value) : (e.key === "Enter" || e.key === " ") && (e.preventDefault(), X(N.value));
		},
		pageStartYear: R,
		rows: B,
		select: X,
		selectToday: ne,
		showBiggerView: q,
		today: M,
		view: P
	};
}
//#endregion
export { v as default };
