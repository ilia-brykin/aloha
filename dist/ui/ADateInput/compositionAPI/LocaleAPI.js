import e from "../../../ATranslation/compositionAPI/ATranslationAPI.js";
import { getTranslatedText as t } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { isoWeek as n, quarterOf as r } from "../utils/dateUtils.js";
import { computed as i, toRef as a } from "vue";
//#region src/ui/ADateInput/compositionAPI/LocaleAPI.js
var o = /[‎‏؜]/g, s = new Date(2025, 10, 22);
function c(e) {
	return `${e || "de"}-u-nu-latn`;
}
function l(e) {
	let t = new Intl.DateTimeFormat(c(e), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	}).formatToParts(s), n = t.filter((e) => [
		"day",
		"month",
		"year"
	].includes(e.type)).map((e) => e.type), r = t.find((e) => e.type === "literal"), i = r ? r.value.replace(o, "").trim() : "";
	return {
		order: n.length === 3 ? n : [
			"day",
			"month",
			"year"
		],
		separator: i || "."
	};
}
function u(e, t = "day") {
	return t === "year" ? ["year"] : t === "month" ? e.filter((e) => e !== "day") : e;
}
function d(e, { order: t, separator: n }, r = "day") {
	return e ? u(t, r).map((t) => t === "year" ? `${e.year}`.padStart(4, "0") : `${e[t]}`.padStart(2, "0")).join(n) : "";
}
function f(e, t = !1) {
	if (!e) return "";
	let n = (e) => `${e || 0}`.padStart(2, "0");
	return `${n(e.hours)}:${n(e.minutes)}${t ? `:${n(e.seconds)}` : ""}`;
}
function p(e) {
	return [
		"month",
		"quarter",
		"week",
		"year"
	].includes(e) ? e : "day";
}
function m(e) {
	try {
		let t = new Intl.Locale(e || "de"), n = t.getWeekInfo ? t.getWeekInfo() : t.weekInfo;
		return n?.firstDay ? n.firstDay % 7 : 1;
	} catch {
		return 1;
	}
}
function h(o) {
	let s = a(o, "locale"), f = a(o, "mode"), { language: h } = e(), g = i(() => s.value || h.value), _ = i(() => c(g.value)), v = i(() => l(g.value)), y = i(() => p(f.value)), b = i(() => m(g.value));
	return {
		dateFormatHint: i(() => {
			let e = {
				day: t({ placeholder: "_A_DATE_INPUT_DAY_LETTERS_" }),
				month: t({ placeholder: "_A_DATE_INPUT_MONTH_LETTERS_" }),
				year: t({ placeholder: "_A_DATE_INPUT_YEAR_LETTERS_" })
			};
			return y.value === "week" ? `${t({ placeholder: "_A_DATE_INPUT_WEEK_SHORT_" })} ${t({ placeholder: "_A_DATE_INPUT_WEEK_LETTERS_" })}/${e.year}` : y.value === "quarter" ? `${t({ placeholder: "_A_DATE_INPUT_QUARTER_SHORT_" })}1–4/${e.year}` : u(v.value.order, y.value).map((t) => e[t]).join(v.value.separator);
		}),
		dateOrder: v,
		firstDayOfWeekLocale: b,
		formatDate: (e, i = y.value) => {
			if (e && i === "week") {
				let r = n(e);
				return `${t({ placeholder: "_A_DATE_INPUT_WEEK_SHORT_" })} ${`${r.week}`.padStart(2, "0")}/${r.year}`;
			}
			return e && i === "quarter" ? `${t({ placeholder: "_A_DATE_INPUT_QUARTER_SHORT_" })}${r(e)}/${e.year}` : d(e, v.value, i);
		},
		formatDateLong: (e) => e ? new Intl.DateTimeFormat(_.value, {
			dateStyle: "full",
			timeZone: "UTC"
		}).format(new Date(Date.UTC(e.year, e.month - 1, e.day))) : "",
		formatMonthName: (e, t = "short") => new Intl.DateTimeFormat(_.value, {
			month: t,
			timeZone: "UTC"
		}).format(new Date(Date.UTC(2025, e - 1, 1))),
		formatMonthTitle: ({ year: e, month: t }) => new Intl.DateTimeFormat(_.value, {
			month: "long",
			year: "numeric",
			timeZone: "UTC"
		}).format(new Date(Date.UTC(e, t - 1, 1))),
		getWeekdayName: (e, t) => new Intl.DateTimeFormat(_.value, {
			weekday: t,
			timeZone: "UTC"
		}).format(new Date(Date.UTC(2025, 10, 23 + e))),
		intlLocale: _,
		unit: y
	};
}
//#endregion
export { h as default, d as formatDateParts, f as formatTimeParts, l as getDateOrder, m as getFirstDayOfWeek, c as getIntlLocale, u as getOrderOfUnit, p as getUnit };
