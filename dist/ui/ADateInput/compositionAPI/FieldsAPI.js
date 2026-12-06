import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { autoFormatText as t, compareByUnit as n, daysBetween as r, fromIsoAny as i, fromIsoTime as a, parseDateText as o, parseMonthText as ee, parseQuarterText as te, parseTimeText as ne, parseWeekText as re, parseYearText as ie, toIsoDate as ae, toIsoTime as s, toIsoUnit as c, todayParts as oe } from "../utils/dateUtils.js";
import { formatTimeParts as l, getOrderOfUnit as u } from "./LocaleAPI.js";
import se from "./ModelFormatAPI.js";
import { computed as d, ref as f, toRef as p, watch as m } from "vue";
import { isArray as h, isEqual as g, isFunction as _, isString as ce } from "lodash-es";
//#region src/ui/ADateInput/compositionAPI/FieldsAPI.js
var le = {
	day: "_A_DATE_INPUT_ERROR_DATE_",
	month: "_A_DATE_INPUT_ERROR_MONTH_",
	quarter: "_A_DATE_INPUT_ERROR_QUARTER_",
	week: "_A_DATE_INPUT_ERROR_WEEK_",
	year: "_A_DATE_INPUT_ERROR_YEAR_"
}, v = {
	range: ["_A_DATE_INPUT_FROM_", "_A_DATE_INPUT_TO_"],
	rangeDate: ["_A_DATE_INPUT_START_DATE_", "_A_DATE_INPUT_END_DATE_"],
	rangeTime: ["_A_DATE_INPUT_START_TIME_", "_A_DATE_INPUT_END_TIME_"]
};
function y(y, { changeModel: ue = () => {}, dateOrder: b = d(() => ({})), formatDate: x = () => "", htmlIdLocal: S = d(() => ""), isErrors: C = d(() => !1), unit: w = d(() => "day") }) {
	let de = p(y, "autoFormat"), T = p(y, "defaultTime"), E = p(y, "errors"), D = p(y, "isDateDisabled"), O = p(y, "isTimeDisabled"), fe = p(y, "max"), k = p(y, "maxDays"), pe = p(y, "maxTime"), me = p(y, "min"), A = p(y, "minDays"), he = p(y, "minTime"), j = p(y, "minuteStep"), M = p(y, "mode"), N = p(y, "withSeconds"), P = p(y, "modelUndefined"), F = p(y, "modelValue"), I = p(y, "range"), L = f({}), R = f({}), z, B = d(() => M.value !== "time"), V = d(() => ["datetime", "time"].includes(M.value)), H = d(() => i(me.value)), U = d(() => i(fe.value)), W = d(() => s(a(he.value), !0)), G = d(() => s(a(pe.value), !0)), { fromModelValue: ge, toModelValue: K } = se(y, {
		hasDate: B,
		hasTime: V,
		unit: w
	}), q = (e) => l(e, N.value), J = d(() => {
		let e = [];
		return (I.value ? [0, 1] : [0]).forEach((t) => {
			B.value && e.push({
				key: `date${t}`,
				kind: "date",
				index: t
			}), V.value && e.push({
				key: `time${t}`,
				kind: "time",
				index: t
			});
		}), e.map((e, t) => {
			let n;
			return I.value ? n = M.value === "datetime" ? v[e.kind === "date" ? "rangeDate" : "rangeTime"][e.index] : v.range[e.index] : M.value === "datetime" && (n = e.kind === "date" ? "_A_DATE_INPUT_DATE_" : "_A_DATE_INPUT_TIME_"), {
				...e,
				id: t === 0 ? S.value : `${S.value}_${e.key}`,
				subLabel: n
			};
		});
	}), _e = (e, t) => ge(I.value ? h(e) ? e[t] : void 0 : e), Y = (e = F.value) => {
		let t = {};
		J.value.forEach((n) => {
			let r = _e(e, n.index);
			t[n.key] = n.kind === "date" ? x(i(r)) : q(a(r));
		}), L.value = t, R.value = {};
	};
	m(F, (e) => {
		g(e, z) || Y();
	}, {
		immediate: !0,
		deep: !0
	}), m([
		b,
		M,
		I
	], () => {
		Object.keys(R.value).length || Y();
	});
	let ve = (e) => {
		if (!B.value) return null;
		let t = o(L.value[`date${e}`] || "", b.value.order);
		return t ? ae(t) : null;
	}, X = (e, t) => _(O.value) && !!O.value(e, ve(t)), ye = (e, t) => {
		if (!e) return { error: { placeholder: "_A_DATE_INPUT_ERROR_TIME_" } };
		let n = j.value || 1;
		if (n > 1 && (e.minutes % n !== 0 || e.seconds)) {
			let t = Math.min(Math.round((e.hours * 60 + e.minutes) / n) * n, 1440 - n), r = {
				hours: Math.floor(t / 60),
				minutes: t % 60,
				seconds: 0
			};
			return { error: {
				placeholder: "_A_DATE_INPUT_ERROR_STEP_",
				extra: {
					step: n,
					example: q(r)
				}
			} };
		}
		let r = s(e, !0);
		return W.value && r < W.value ? { error: {
			placeholder: "_A_DATE_INPUT_ERROR_MIN_TIME_",
			extra: { time: q(a(W.value)) }
		} } : G.value && r > G.value ? { error: {
			placeholder: "_A_DATE_INPUT_ERROR_MAX_TIME_",
			extra: { time: q(a(G.value)) }
		} } : X(s(e, N.value), t) ? { error: { placeholder: "_A_DATE_INPUT_ERROR_TIME_DISABLED_" } } : { value: e };
	}, be = (e) => {
		let t = j.value > 1 ? j.value : 30, n = (e) => {
			let t = a(e);
			return t.hours * 60 + t.minutes;
		}, r = W.value ? n(W.value) : 0, i = G.value ? n(G.value) : 1439, o = [];
		for (let n = Math.ceil(r / t) * t; n <= i; n += t) {
			let t = {
				hours: Math.floor(n / 60),
				minutes: n % 60,
				seconds: 0
			}, r = s(t, N.value);
			o.push({
				value: r,
				text: q(t),
				disabled: X(r, e)
			});
		}
		return o;
	}, Z = (e) => {
		let t = `${L.value[e.key] || ""}`.trim();
		if (!t) return { value: null };
		if (e.kind === "time") return ye(ne(t), e.index);
		let r = {
			day: () => o(t, b.value.order),
			month: () => ee(t, u(b.value.order, "month")),
			quarter: () => te(t),
			week: () => re(t),
			year: () => ie(t)
		}[w.value]();
		return r ? H.value && n(r, H.value, w.value) < 0 ? { error: {
			placeholder: "_A_DATE_INPUT_ERROR_MIN_",
			extra: { date: x(H.value) }
		} } : U.value && n(r, U.value, w.value) > 0 ? { error: {
			placeholder: "_A_DATE_INPUT_ERROR_MAX_",
			extra: { date: x(U.value) }
		} } : _(D.value) && D.value(c(r, w.value)) ? { error: { placeholder: "_A_DATE_INPUT_ERROR_DISABLED_" } } : { value: r } : { error: {
			placeholder: le[w.value],
			extra: { example: x(oe()) }
		} };
	}, xe = (e, t, n) => {
		if (!I.value || w.value !== "day" || !n[0] || !n[1]) return;
		let i = r(t.date0, t.date1), a;
		A.value && i < A.value ? a = {
			placeholder: "_A_DATE_INPUT_ERROR_MIN_DAYS_",
			extra: { days: A.value }
		} : k.value && i > k.value && (a = {
			placeholder: "_A_DATE_INPUT_ERROR_MAX_DAYS_",
			extra: { days: k.value }
		}), a && (e.date1 = a, n[1] = null);
	}, Se = (e) => {
		let t = J.value.find((t) => t.kind === "date" && t.index === e);
		return t && Z(t).value || void 0;
	}, Ce = () => {
		B.value && V.value && T.value && J.value.filter((e) => e.kind === "time").forEach((e) => {
			let t = h(T.value) ? T.value[e.index] : T.value;
			t && !`${L.value[e.key] || ""}`.trim() && `${L.value[`date${e.index}`] || ""}`.trim() && (L.value[e.key] = t);
		});
	}, Q = () => {
		Ce();
		let e = {}, t = {};
		J.value.forEach((n) => {
			let r = Z(n);
			r.error ? e[n.key] = r.error : (t[n.key] = r.value, r.value && (L.value[n.key] = n.kind === "date" ? x(r.value) : q(r.value)));
		});
		let n = (I.value ? [0, 1] : [0]).map((e) => {
			let n = t[`date${e}`], r = t[`time${e}`];
			return B.value && !n || V.value && !r ? null : V.value ? B.value ? `${c(n)}T${s(r, N.value)}` : s(r, N.value) : c(n, w.value);
		});
		if (I.value && n[0] && n[1] && n[1] < n[0]) {
			let t = J.value.filter((e) => e.index === 1), r = B.value && n[1].slice(0, 10) < n[0].slice(0, 10) ? t[0] : t[t.length - 1];
			e[r.key] = { placeholder: "_A_DATE_INPUT_ERROR_RANGE_" }, n[1] = null;
		}
		xe(e, t, n), R.value = e;
		let r;
		r = I.value ? n[0] || n[1] ? n.map(K) : P.value : n[0] ? K(n[0]) : P.value, g(r, F.value) || (z = r, ue({ model: r }));
	}, we = (e) => {
		Y(e), Q();
	}, Te = (e) => {
		L.value[e.key] = "", Q();
	}, Ee = (e) => e.kind === "time" ? [N.value ? [
		2,
		2,
		2
	] : [2, 2], ":"] : w.value !== "day" && w.value !== "month" ? [[], ""] : [u(b.value.order, w.value).map((e) => e === "year" ? 4 : 2), b.value.separator], De = (e, n) => {
		let r = n.target.value;
		if (de.value && n.inputType === "insertText" && n.target.selectionStart === r.length) {
			let i = t(r, ...Ee(e));
			i !== r && (n.target.value = i, r = i);
		}
		L.value[e.key] = r;
	}, Oe = (e) => {
		e.key === "Enter" && Q();
	}, ke = d(() => {
		let t = J.value.length > 1;
		return J.value.filter((e) => R.value[e.key]).map((n) => {
			let r = e(R.value[n.key]);
			return t ? `${e({ placeholder: n.subLabel })}: ${r}` : r;
		});
	}), $ = d(() => {
		let e = [];
		return C.value && (e = ce(E.value) ? [E.value] : E.value), [...e, ...ke.value];
	});
	return {
		applyModel: we,
		clearField: Te,
		commit: Q,
		errorsAll: $,
		fields: J,
		getAriaInvalid: (e) => C.value || R.value[e.key] ? "true" : void 0,
		getDateOfIndex: Se,
		getTimeOptions: be,
		hasDate: B,
		hasTime: V,
		isErrorsAll: d(() => $.value.length > 0),
		maxDate: U,
		minDate: H,
		onInput: De,
		onKeydown: Oe,
		texts: L
	};
}
//#endregion
export { y as default };
