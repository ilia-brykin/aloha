import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { autoFormatText as t, compareByUnit as n, daysBetween as r, fromIsoAny as i, fromIsoTime as a, parseDateText as o, parseMonthText as ee, parseQuarterText as te, parseTimeText as ne, parseWeekText as re, parseYearText as ie, toIsoDate as ae, toIsoTime as s, toIsoUnit as c, todayParts as oe } from "../utils/dateUtils.js";
import { formatTimeParts as se, getOrderOfUnit as l } from "./LocaleAPI.js";
import ce from "./ModelFormatAPI.js";
import { computed as u, ref as d, toRef as f, watch as p } from "vue";
import { isArray as m, isEqual as h, isFunction as g, isString as le } from "lodash-es";
//#region src/ui/ADateInput/compositionAPI/FieldsAPI.js
var ue = {
	day: "_A_DATE_INPUT_ERROR_DATE_",
	month: "_A_DATE_INPUT_ERROR_MONTH_",
	quarter: "_A_DATE_INPUT_ERROR_QUARTER_",
	week: "_A_DATE_INPUT_ERROR_WEEK_",
	year: "_A_DATE_INPUT_ERROR_YEAR_"
}, _ = " – ", v = (e) => {
	let t = `${e || ""}`.trim().split(/\s+[-–—~]\s+|\s*[–—~]\s*/);
	return [t[0] || "", t.slice(1).join(" ")];
}, de = {
	range: ["_A_DATE_INPUT_FROM_", "_A_DATE_INPUT_TO_"],
	rangeDate: ["_A_DATE_INPUT_START_DATE_", "_A_DATE_INPUT_END_DATE_"],
	rangeTime: ["_A_DATE_INPUT_START_TIME_", "_A_DATE_INPUT_END_TIME_"]
};
function y(y, { changeModel: fe = () => {}, dateOrder: b = u(() => ({})), formatDate: x = () => "", htmlIdLocal: S = u(() => ""), isErrors: C = u(() => !1), unit: w = u(() => "day") }) {
	let pe = f(y, "autoFormat"), T = f(y, "defaultTime"), E = f(y, "errors"), D = f(y, "isDateDisabled"), O = f(y, "isTimeDisabled"), me = f(y, "max"), k = f(y, "maxDays"), he = f(y, "maxTime"), ge = f(y, "min"), A = f(y, "minDays"), _e = f(y, "minTime"), j = f(y, "minuteStep"), M = f(y, "mode"), N = f(y, "withSeconds"), P = f(y, "modelUndefined"), F = f(y, "modelValue"), I = f(y, "range"), L = d({}), R = d({}), z, B = u(() => M.value !== "time"), V = u(() => ["datetime", "time"].includes(M.value)), H = u(() => i(ge.value)), U = u(() => i(me.value)), W = u(() => s(a(_e.value), !0)), G = u(() => s(a(he.value), !0)), { fromModelValue: ve, toModelValue: K } = ce(y, {
		hasDate: B,
		hasTime: V,
		unit: w
	}), q = (e) => se(e, N.value), J = u(() => I.value && !V.value), Y = d(null), X = u(() => {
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
			return I.value ? n = M.value === "datetime" ? de[e.kind === "date" ? "rangeDate" : "rangeTime"][e.index] : de.range[e.index] : M.value === "datetime" && (n = e.kind === "date" ? "_A_DATE_INPUT_DATE_" : "_A_DATE_INPUT_TIME_"), {
				...e,
				id: t === 0 ? S.value : `${S.value}_${e.key}`,
				subLabel: n
			};
		});
	}), ye = u(() => J.value ? [{
		key: "range",
		kind: "date",
		index: 0,
		id: S.value,
		isRange: !0
	}] : X.value), be = u(() => {
		if (Y.value !== null) return Y.value;
		let e = L.value.date0 || "", t = L.value.date1 || "";
		return e || t ? `${e}${_}${t}` : "";
	}), xe = (e) => e.isRange ? be.value : L.value[e.key], Se = (e, t) => ve(I.value ? m(e) ? e[t] : void 0 : e), Z = (e = F.value) => {
		let t = {};
		X.value.forEach((n) => {
			let r = Se(e, n.index);
			t[n.key] = n.kind === "date" ? x(i(r)) : q(a(r));
		}), L.value = t, Y.value = null, R.value = {};
	};
	p(F, (e) => {
		h(e, z) || Z();
	}, {
		immediate: !0,
		deep: !0
	}), p([
		b,
		M,
		I
	], () => {
		Object.keys(R.value).length || Z();
	});
	let Ce = (e) => {
		if (!B.value) return null;
		let t = o(L.value[`date${e}`] || "", b.value.order);
		return t ? ae(t) : null;
	}, we = (e, t) => g(O.value) && !!O.value(e, Ce(t)), Te = (e, t) => {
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
		} } : we(s(e, N.value), t) ? { error: { placeholder: "_A_DATE_INPUT_ERROR_TIME_DISABLED_" } } : { value: e };
	}, Ee = (e) => {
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
				disabled: we(r, e)
			});
		}
		return o;
	}, De = (e) => {
		let t = `${L.value[e.key] || ""}`.trim();
		if (!t) return { value: null };
		if (e.kind === "time") return Te(ne(t), e.index);
		let r = {
			day: () => o(t, b.value.order),
			month: () => ee(t, l(b.value.order, "month")),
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
		} } : g(D.value) && D.value(c(r, w.value)) ? { error: { placeholder: "_A_DATE_INPUT_ERROR_DISABLED_" } } : { value: r } : { error: {
			placeholder: ue[w.value],
			extra: { example: x(oe()) }
		} };
	}, Oe = (e, t, n) => {
		if (!I.value || w.value !== "day" || !n[0] || !n[1]) return;
		let i = r(t.date0, t.date1), a;
		A.value && i < A.value ? a = {
			placeholder: "_A_DATE_INPUT_ERROR_MIN_DAYS_",
			extra: { days: A.value }
		} : k.value && i > k.value && (a = {
			placeholder: "_A_DATE_INPUT_ERROR_MAX_DAYS_",
			extra: { days: k.value }
		}), a && (e.date1 = a, n[1] = null);
	}, ke = (e) => {
		let t = X.value.find((t) => t.kind === "date" && t.index === e);
		return t && De(t).value || void 0;
	}, Ae = () => {
		B.value && V.value && T.value && X.value.filter((e) => e.kind === "time").forEach((e) => {
			let t = m(T.value) ? T.value[e.index] : T.value;
			t && !`${L.value[e.key] || ""}`.trim() && `${L.value[`date${e.index}`] || ""}`.trim() && (L.value[e.key] = t);
		});
	}, Q = () => {
		J.value && Y.value !== null && ([L.value.date0, L.value.date1] = v(Y.value), Y.value = null), Ae();
		let e = {}, t = {};
		X.value.forEach((n) => {
			let r = De(n);
			r.error ? e[n.key] = r.error : (t[n.key] = r.value, r.value && (L.value[n.key] = n.kind === "date" ? x(r.value) : q(r.value)));
		});
		let n = (I.value ? [0, 1] : [0]).map((e) => {
			let n = t[`date${e}`], r = t[`time${e}`];
			return B.value && !n || V.value && !r ? null : V.value ? B.value ? `${c(n)}T${s(r, N.value)}` : s(r, N.value) : c(n, w.value);
		});
		if (I.value && n[0] && n[1] && n[1] < n[0]) {
			let t = X.value.filter((e) => e.index === 1), r = B.value && n[1].slice(0, 10) < n[0].slice(0, 10) ? t[0] : t[t.length - 1];
			e[r.key] = { placeholder: "_A_DATE_INPUT_ERROR_RANGE_" }, n[1] = null;
		}
		Oe(e, t, n), R.value = e;
		let r;
		r = I.value ? n[0] || n[1] ? n.map(K) : P.value : n[0] ? K(n[0]) : P.value, h(r, F.value) || (z = r, fe({ model: r }));
	}, je = (e) => {
		Z(e), Q();
	}, Me = (e) => {
		e.isRange ? (Y.value = null, L.value.date0 = "", L.value.date1 = "") : L.value[e.key] = "", Q();
	}, Ne = (e) => e.kind === "time" ? [N.value ? [
		2,
		2,
		2
	] : [2, 2], ":"] : w.value !== "day" && w.value !== "month" ? [[], ""] : [l(b.value.order, w.value).map((e) => e === "year" ? 4 : 2), b.value.separator], Pe = (e, n) => {
		if (e.isRange) {
			Y.value = n.target.value;
			return;
		}
		let r = n.target.value;
		if (pe.value && n.inputType === "insertText" && n.target.selectionStart === r.length) {
			let i = t(r, ...Ne(e));
			i !== r && (n.target.value = i, r = i);
		}
		L.value[e.key] = r;
	}, Fe = (e) => {
		e.key === "Enter" && Q();
	}, Ie = u(() => {
		let t = X.value.length > 1;
		return X.value.filter((e) => R.value[e.key]).map((n) => {
			let r = e(R.value[n.key]);
			return t ? `${e({ placeholder: n.subLabel })}: ${r}` : r;
		});
	}), $ = u(() => {
		let e = [];
		return C.value && (e = le(E.value) ? [E.value] : E.value), [...e, ...Ie.value];
	});
	return {
		applyModel: je,
		clearField: Me,
		commit: Q,
		errorsAll: $,
		fields: X,
		getAriaInvalid: (e) => {
			let t = e.isRange ? ["date0", "date1"] : [e.key];
			return C.value || t.some((e) => R.value[e]) ? "true" : void 0;
		},
		getDateOfIndex: ke,
		getFieldText: xe,
		getTimeOptions: Ee,
		hasDate: B,
		hasTime: V,
		inputFields: ye,
		isErrorsAll: u(() => $.value.length > 0),
		isRangeSingle: J,
		maxDate: U,
		minDate: H,
		onInput: Pe,
		onKeydown: Fe,
		texts: L
	};
}
//#endregion
export { _ as RANGE_SEPARATOR, y as default, v as splitRangeText };
