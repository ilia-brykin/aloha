import e from "./ModelFormatAPI.js";
import { formatTimeParts as t, getOrderOfUnit as n } from "./LocaleAPI.js";
import { getTranslatedText as r } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { autoFormatText as i, compareByUnit as a, daysBetween as ee, fromIsoAny as o, fromIsoTime as s, parseDateText as c, parseMonthText as te, parseQuarterText as ne, parseTimeText as re, parseWeekText as ie, parseYearText as ae, toIsoDate as oe, toIsoTime as l, toIsoUnit as u, todayParts as se } from "../utils/dateUtils.js";
import { computed as d, ref as f, toRef as p, watch as m } from "vue";
import { isArray as h, isEqual as g, isFunction as _, isString as ce } from "lodash-es";
// src/ui/ADateInput/compositionAPI/FieldsAPI.js
var le = {
	day: "_A_DATE_INPUT_ERROR_DATE_",
	month: "_A_DATE_INPUT_ERROR_MONTH_",
	quarter: "_A_DATE_INPUT_ERROR_QUARTER_",
	week: "_A_DATE_INPUT_ERROR_WEEK_",
	year: "_A_DATE_INPUT_ERROR_YEAR_"
}, v = " – ", ue = (e) => {
	let t = `${e || ""}`.trim().split(/\s+[-–—~]\s+|\s*[–—~]\s*/);
	return [t[0] || "", t.slice(1).join(" ")];
}, de = {
	range: ["_A_DATE_INPUT_FROM_", "_A_DATE_INPUT_TO_"],
	rangeDate: ["_A_DATE_INPUT_START_DATE_", "_A_DATE_INPUT_END_DATE_"],
	rangeTime: ["_A_DATE_INPUT_START_TIME_", "_A_DATE_INPUT_END_TIME_"]
};
function y(y, { changeModel: fe = () => {}, dateOrder: b = d(() => ({})), formatDate: x = () => "", htmlIdLocal: S = d(() => ""), isErrors: C = d(() => !1), unit: w = d(() => "day") }) {
	let pe = p(y, "autoFormat"), T = p(y, "defaultTime"), E = p(y, "errors"), D = p(y, "isDateDisabled"), O = p(y, "isTimeDisabled"), me = p(y, "max"), k = p(y, "maxDays"), he = p(y, "maxTime"), ge = p(y, "min"), A = p(y, "minDays"), _e = p(y, "minTime"), j = p(y, "minuteStep"), M = p(y, "mode"), N = p(y, "withSeconds"), P = p(y, "modelUndefined"), F = p(y, "modelValue"), I = p(y, "range"), L = f({}), R = f({}), z, B = d(() => M.value !== "time"), V = d(() => ["datetime", "time"].includes(M.value)), H = d(() => o(ge.value)), U = d(() => o(me.value)), W = d(() => l(s(_e.value), !0)), G = d(() => l(s(he.value), !0)), { fromModelValue: ve, toModelValue: K } = e(y, {
		hasDate: B,
		hasTime: V,
		unit: w
	}), q = (e) => t(e, N.value), J = d(() => I.value && !V.value), Y = f(null), X = d(() => {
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
	}), ye = d(() => J.value ? [{
		key: "range",
		kind: "date",
		index: 0,
		id: S.value,
		isRange: !0
	}] : X.value), be = d(() => {
		if (Y.value !== null) return Y.value;
		let e = L.value.date0 || "", t = L.value.date1 || "";
		return e || t ? `${e}${v}${t}` : "";
	}), xe = (e) => e.isRange ? be.value : L.value[e.key], Se = (e, t) => ve(I.value ? h(e) ? e[t] : void 0 : e), Z = (e = F.value) => {
		let t = {};
		X.value.forEach((n) => {
			let r = Se(e, n.index);
			t[n.key] = n.kind === "date" ? x(o(r)) : q(s(r));
		}), L.value = t, Y.value = null, R.value = {};
	};
	m(F, (e) => {
		g(e, z) || Z();
	}, {
		immediate: !0,
		deep: !0
	}), m([
		b,
		M,
		I
	], () => {
		Object.keys(R.value).length || Z();
	});
	let Ce = (e) => {
		if (!B.value) return null;
		let t = c(L.value[`date${e}`] || "", b.value.order);
		return t ? oe(t) : null;
	}, we = (e, t) => _(O.value) && !!O.value(e, Ce(t)), Te = (e, t) => {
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
		let r = l(e, !0);
		return W.value && r < W.value ? { error: {
			placeholder: "_A_DATE_INPUT_ERROR_MIN_TIME_",
			extra: { time: q(s(W.value)) }
		} } : G.value && r > G.value ? { error: {
			placeholder: "_A_DATE_INPUT_ERROR_MAX_TIME_",
			extra: { time: q(s(G.value)) }
		} } : we(l(e, N.value), t) ? { error: { placeholder: "_A_DATE_INPUT_ERROR_TIME_DISABLED_" } } : { value: e };
	}, Ee = (e) => {
		let t = j.value > 1 ? j.value : 30, n = (e) => {
			let t = s(e);
			return t.hours * 60 + t.minutes;
		}, r = W.value ? n(W.value) : 0, i = G.value ? n(G.value) : 1439, a = [];
		for (let n = Math.ceil(r / t) * t; n <= i; n += t) {
			let t = {
				hours: Math.floor(n / 60),
				minutes: n % 60,
				seconds: 0
			}, r = l(t, N.value);
			a.push({
				value: r,
				text: q(t),
				disabled: we(r, e)
			});
		}
		return a;
	}, De = (e) => {
		let t = `${L.value[e.key] || ""}`.trim();
		if (!t) return { value: null };
		if (e.kind === "time") return Te(re(t), e.index);
		let r = {
			day: () => c(t, b.value.order),
			month: () => te(t, n(b.value.order, "month")),
			quarter: () => ne(t),
			week: () => ie(t),
			year: () => ae(t)
		}[w.value]();
		return r ? H.value && a(r, H.value, w.value) < 0 ? { error: {
			placeholder: "_A_DATE_INPUT_ERROR_MIN_",
			extra: { date: x(H.value) }
		} } : U.value && a(r, U.value, w.value) > 0 ? { error: {
			placeholder: "_A_DATE_INPUT_ERROR_MAX_",
			extra: { date: x(U.value) }
		} } : _(D.value) && D.value(u(r, w.value)) ? { error: { placeholder: "_A_DATE_INPUT_ERROR_DISABLED_" } } : { value: r } : { error: {
			placeholder: le[w.value],
			extra: { example: x(se()) }
		} };
	}, Oe = (e, t, n) => {
		if (!I.value || w.value !== "day" || !n[0] || !n[1]) return;
		let r = ee(t.date0, t.date1), i;
		A.value && r < A.value ? i = {
			placeholder: "_A_DATE_INPUT_ERROR_MIN_DAYS_",
			extra: { days: A.value }
		} : k.value && r > k.value && (i = {
			placeholder: "_A_DATE_INPUT_ERROR_MAX_DAYS_",
			extra: { days: k.value }
		}), i && (e.date1 = i, n[1] = null);
	}, ke = (e) => {
		let t = X.value.find((t) => t.kind === "date" && t.index === e);
		return t && De(t).value || void 0;
	}, Ae = () => {
		B.value && V.value && T.value && X.value.filter((e) => e.kind === "time").forEach((e) => {
			let t = h(T.value) ? T.value[e.index] : T.value;
			t && !`${L.value[e.key] || ""}`.trim() && `${L.value[`date${e.index}`] || ""}`.trim() && (L.value[e.key] = t);
		});
	}, Q = () => {
		J.value && Y.value !== null && ([L.value.date0, L.value.date1] = ue(Y.value), Y.value = null), Ae();
		let e = {}, t = {};
		X.value.forEach((n) => {
			let r = De(n);
			r.error ? e[n.key] = r.error : (t[n.key] = r.value, r.value && (L.value[n.key] = n.kind === "date" ? x(r.value) : q(r.value)));
		});
		let n = (I.value ? [0, 1] : [0]).map((e) => {
			let n = t[`date${e}`], r = t[`time${e}`];
			return B.value && !n || V.value && !r ? null : V.value ? B.value ? `${u(n)}T${l(r, N.value)}` : l(r, N.value) : u(n, w.value);
		});
		if (I.value && n[0] && n[1] && n[1] < n[0]) {
			let t = X.value.filter((e) => e.index === 1), r = B.value && n[1].slice(0, 10) < n[0].slice(0, 10) ? t[0] : t[t.length - 1];
			e[r.key] = { placeholder: "_A_DATE_INPUT_ERROR_RANGE_" }, n[1] = null;
		}
		Oe(e, t, n), R.value = e;
		let r;
		r = I.value ? n[0] || n[1] ? n.map(K) : P.value : n[0] ? K(n[0]) : P.value, g(r, F.value) || (z = r, fe({ model: r }));
	}, je = (e) => {
		Z(e), Q();
	}, Me = (e) => {
		e.isRange ? (Y.value = null, L.value.date0 = "", L.value.date1 = "") : L.value[e.key] = "", Q();
	}, Ne = (e) => e.kind === "time" ? [N.value ? [
		2,
		2,
		2
	] : [2, 2], ":"] : w.value !== "day" && w.value !== "month" ? [[], ""] : [n(b.value.order, w.value).map((e) => e === "year" ? 4 : 2), b.value.separator], Pe = (e, t) => {
		if (e.isRange) {
			Y.value = t.target.value;
			return;
		}
		let n = t.target.value;
		if (pe.value && t.inputType === "insertText" && t.target.selectionStart === n.length) {
			let r = i(n, ...Ne(e));
			r !== n && (t.target.value = r, n = r);
		}
		L.value[e.key] = n;
	}, Fe = (e) => {
		e.key === "Enter" && Q();
	}, Ie = d(() => {
		let e = X.value.length > 1;
		return X.value.filter((e) => R.value[e.key]).map((t) => {
			let n = r(R.value[t.key]);
			return e ? `${r({ placeholder: t.subLabel })}: ${n}` : n;
		});
	}), $ = d(() => {
		let e = [];
		return C.value && (e = ce(E.value) ? [E.value] : E.value), [...e, ...Ie.value];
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
		isErrorsAll: d(() => $.value.length > 0),
		isRangeSingle: J,
		maxDate: U,
		minDate: H,
		onInput: Pe,
		onKeydown: Fe,
		texts: L
	};
}
export { v as RANGE_SEPARATOR, y as default, ue as splitRangeText };
