//#region src/ui/ADateInput/utils/dateUtils.js
var e = (e, t = 2) => `${e}`.padStart(t, "0");
function t(e, t) {
	return new Date(Date.UTC(e, t, 0)).getUTCDate();
}
function n({ year: e, month: n, day: r } = {}) {
	return Number.isInteger(e) && Number.isInteger(n) && Number.isInteger(r) && e >= 1 && e <= 9999 && n >= 1 && n <= 12 && r >= 1 && r <= t(e, n);
}
function r({ hours: e, minutes: t, seconds: n = 0 } = {}) {
	return Number.isInteger(e) && Number.isInteger(t) && Number.isInteger(n) && e >= 0 && e <= 23 && t >= 0 && t <= 59 && n >= 0 && n <= 59;
}
function i(t) {
	return t ? `${e(t.year, 4)}-${e(t.month)}-${e(t.day)}` : null;
}
function a(t, n = !1) {
	return t ? `${e(t.hours)}:${e(t.minutes)}${n ? `:${e(t.seconds || 0)}` : ""}` : null;
}
function o(e) {
	let t = /(?:^|T)(\d{2}):(\d{2})(?::(\d{2}))?/.exec(e || "");
	if (!t) return null;
	let n = {
		hours: +t[1],
		minutes: +t[2],
		seconds: t[3] ? +t[3] : 0
	};
	return r(n) ? n : null;
}
var s = (e) => Date.UTC(e.year, e.month - 1, e.day), c = (e) => {
	let t = new Date(e);
	return {
		year: t.getUTCFullYear(),
		month: t.getUTCMonth() + 1,
		day: t.getUTCDate()
	};
};
function l(e, t) {
	return s(e) - s(t);
}
function u(e, t) {
	return c(s(e) + t * 864e5);
}
function d(e, n) {
	let r = e.year * 12 + (e.month - 1) + n, i = Math.floor(r / 12), a = r - i * 12 + 1;
	return {
		year: i,
		month: a,
		day: Math.min(e.day, t(i, a))
	};
}
function f(e) {
	return new Date(s(e)).getUTCDay();
}
function p(e, t = 1) {
	return u(e, -((f(e) - t + 7) % 7));
}
function m(e, t = 1) {
	return u(p(e, t), 6);
}
function h({ year: e, month: t }, n = 1) {
	let r = p({
		year: e,
		month: t,
		day: 1
	}, n), i = [];
	for (let e = 0; e < 6; e++) {
		let e = [];
		for (let t = 0; t < 7; t++) e.push(r), r = u(r, 1);
		i.push(e);
	}
	return i;
}
function g(e, t, n) {
	return t && l(e, t) < 0 ? t : n && l(e, n) > 0 ? n : e;
}
function _(e = /* @__PURE__ */ new Date()) {
	return {
		year: e.getFullYear(),
		month: e.getMonth() + 1,
		day: e.getDate()
	};
}
function v(e, t = /* @__PURE__ */ new Date()) {
	if (e >= 100) return e;
	let n = t.getFullYear(), r = 2e3 + e;
	return r <= n + 20 ? r : 1900 + e;
}
function y(e, t = [
	"day",
	"month",
	"year"
], r = /* @__PURE__ */ new Date()) {
	let i = `${e ?? ""}`.trim();
	if (!i) return null;
	let a = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(i);
	if (a) {
		let e = {
			year: +a[1],
			month: +a[2],
			day: +a[3]
		};
		return n(e) ? e : null;
	}
	let o;
	if (/^\d{6}$|^\d{8}$/.test(i)) {
		let e = i.length - 4, n = 0;
		o = t.map((t) => {
			let r = t === "year" ? e : 2, a = i.slice(n, n + r);
			return n += r, a;
		});
	} else o = i.split(/[./\s-]+/).filter(Boolean);
	if (!o.every((e) => /^\d+$/.test(e))) return null;
	let s = {};
	if (o.length === 3) t.forEach((e, t) => {
		s[e] = +o[t];
	});
	else if (o.length === 2) t.filter((e) => e !== "year").forEach((e, t) => {
		s[e] = +o[t];
	}), s.year = r.getFullYear();
	else return null;
	return o.length === 3 && `${o[t.indexOf("year")]}`.length <= 2 && (s.year = v(s.year, r)), n(s) ? s : null;
}
function b(e) {
	let t = `${e ?? ""}`.trim().toLowerCase(), n = /^(\d{1,2})(?:[:.h]?(\d{2})(?:[:.]?(\d{2}))?)?\s*(am|pm)?$/.exec(t);
	if (!n) return null;
	let i = +n[1], a = n[2] ? +n[2] : 0, o = n[3] ? +n[3] : 0;
	if (n[4]) {
		if (i < 1 || i > 12) return null;
		i = i % 12 + (n[4] === "pm" ? 12 : 0);
	}
	let s = {
		hours: i,
		minutes: a,
		seconds: o
	};
	return r(s) ? s : null;
}
function x(e) {
	let t = /^(\d{4})-Q([1-4])$/.exec(e || "");
	if (t) return N(+t[1], +t[2]);
	let r = /^(\d{4})-W(\d{2})$/.exec(e || "");
	if (r) return +r[2] >= 1 && +r[2] <= O(+r[1]) ? k(+r[1], +r[2]) : null;
	let i = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?/.exec(e || "");
	if (!i) return null;
	let a = {
		year: +i[1],
		month: i[2] ? +i[2] : 1,
		day: i[3] ? +i[3] : 1
	};
	return n(a) ? a : null;
}
function S(t, n = "day") {
	if (!t) return null;
	if (n === "year") return e(t.year, 4);
	if (n === "month") return `${e(t.year, 4)}-${e(t.month)}`;
	if (n === "quarter") return `${e(t.year, 4)}-Q${M(t)}`;
	if (n === "week") {
		let n = D(t);
		return `${e(n.year, 4)}-W${e(n.week)}`;
	}
	return i(t);
}
function C(e, t, n = "day") {
	return n === "week" ? l(p(e, 1), p(t, 1)) : n === "quarter" ? e.year === t.year ? M(e) - M(t) : e.year - t.year : e.year !== t.year || n === "year" ? e.year - t.year : e.month !== t.month || n === "month" ? e.month - t.month : e.day - t.day;
}
function w(e, t, n = "day") {
	return !!e && !!t && C(e, t, n) === 0;
}
function T(e, t = ["month", "year"], r = /* @__PURE__ */ new Date()) {
	let i = `${e ?? ""}`.trim(), a = /^(\d{4})-(\d{1,2})$/.exec(i), o;
	if (a) o = {
		year: a[1],
		month: a[2]
	};
	else if (/^\d{6}$/.test(i)) o = t[0] === "year" ? {
		year: i.slice(0, 4),
		month: i.slice(4)
	} : {
		month: i.slice(0, 2),
		year: i.slice(2)
	};
	else {
		let e = i.split(/[./\s-]+/).filter(Boolean);
		if (e.length !== 2 || !e.every((e) => /^\d+$/.test(e))) return null;
		o = {
			[t[0]]: e[0],
			[t[1]]: e[1]
		};
	}
	let s = {
		year: o.year.length <= 2 ? v(+o.year, r) : +o.year,
		month: +o.month,
		day: 1
	};
	return n(s) ? s : null;
}
function E(e, t = /* @__PURE__ */ new Date()) {
	let r = `${e ?? ""}`.trim();
	if (!/^\d{1,4}$/.test(r)) return null;
	let i = {
		year: r.length <= 2 ? v(+r, t) : +r,
		month: 1,
		day: 1
	};
	return n(i) ? i : null;
}
function D(e) {
	let t = u(e, 3 - (f(e) + 6) % 7), n = {
		year: t.year,
		month: 1,
		day: 1
	};
	return {
		year: t.year,
		week: Math.floor((s(t) - s(n)) / 6048e5) + 1
	};
}
function O(e) {
	return D({
		year: e,
		month: 12,
		day: 28
	}).week;
}
function k(e, t) {
	return u(p({
		year: e,
		month: 1,
		day: 4
	}, 1), (t - 1) * 7);
}
function A(e, t = /* @__PURE__ */ new Date()) {
	let n = `${e ?? ""}`.trim(), r, i, a = /^(\d{4})-?W(\d{1,2})$/i.exec(n), o = /^\D*?(\d{1,2})(?:[\s./-]+(\d{2}|\d{4}))?$/.exec(n);
	if (a) r = +a[1], i = +a[2];
	else if (o) i = +o[1], r = o[2] ? o[2].length === 2 ? v(+o[2], t) : +o[2] : D(_(t)).year;
	else return null;
	return r < 1 || r > 9999 || i < 1 || i > O(r) ? null : k(r, i);
}
function j(e, t) {
	return Math.round((s(t) - s(e)) / 864e5);
}
function M(e) {
	return Math.floor((e.month - 1) / 3) + 1;
}
function N(e, t) {
	return {
		year: e,
		month: (t - 1) * 3 + 1,
		day: 1
	};
}
function P(e, t = /* @__PURE__ */ new Date()) {
	let n = `${e ?? ""}`.trim(), r = /^(\d{4})-?Q([1-4])$/i.exec(n), i = /^\D*?([1-4])(?:[\s./-]+(\d{2}|\d{4}))?$/.exec(n);
	if (r) return N(+r[1], +r[2]);
	if (!i) return null;
	let a = t.getFullYear();
	return i[2] && (a = i[2].length === 2 ? v(+i[2], t) : +i[2]), a >= 1 && a <= 9999 ? N(a, +i[1]) : null;
}
function F(e, t, n) {
	if (!n || !t.length) return e;
	if (e.endsWith(n + n)) return e.slice(0, -n.length);
	let r = e.split(n), i = r[r.length - 1];
	return r.length < t.length && /^\d+$/.test(i) && i.length === t[r.length - 1] ? e + n : e;
}
//#endregion
export { u as addDays, d as addMonths, F as autoFormatText, g as clampDate, C as compareByUnit, l as compareDates, j as daysBetween, t as daysInMonth, m as endOfWeek, v as expandYear, x as fromIsoAny, o as fromIsoTime, h as getMonthGrid, w as isSameUnit, n as isValidDateParts, r as isValidTimeParts, D as isoWeek, y as parseDateText, T as parseMonthText, P as parseQuarterText, b as parseTimeText, A as parseWeekText, E as parseYearText, M as quarterOf, N as quarterToDate, p as startOfWeek, i as toIsoDate, a as toIsoTime, S as toIsoUnit, _ as todayParts, k as weekToDate, f as weekday, O as weeksInYear };
