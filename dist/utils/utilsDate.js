import e from "../ATranslation/compositionAPI/ATranslationAPI.js";
//#region src/utils/utilsDate.js
var t = "en", { language: n } = e();
function r(e) {
	return e || n.value || t;
}
var i = {
	second: 1e3,
	minute: 6e4,
	hour: 36e5,
	day: 864e5,
	week: 6048e5
}, a = {
	ms: "ms",
	millisecond: "ms",
	milliseconds: "ms",
	second: "second",
	seconds: "second",
	minute: "minute",
	minutes: "minute",
	hour: "hour",
	hours: "hour",
	day: "day",
	days: "day",
	week: "week",
	weeks: "week",
	month: "month",
	months: "month",
	year: "year",
	years: "year"
};
function o(e) {
	let t = a[e];
	if (!t) throw Error(`Unsupported unit: ${e}`);
	return t;
}
function s(e, t) {
	return new Date(e, t + 1, 0).getDate();
}
function c(e) {
	return Math.round((new Date(e.getFullYear(), e.getMonth(), e.getDate()) - new Date(e.getFullYear(), 0, 1)) / i.day) + 1;
}
function l(e) {
	let t = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()));
	t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
	let n = Date.UTC(t.getUTCFullYear(), 0, 1);
	return {
		week: Math.ceil(((t - n) / i.day + 1) / 7),
		year: t.getUTCFullYear()
	};
}
function u(e) {
	return l(b(e) || /* @__PURE__ */ new Date(NaN)).week;
}
var d = "(?:[T ](\\d\\d)(?::(\\d\\d)(?::(\\d\\d)(?:[.,](\\d+))?)?)?\\s*([Zz]|[+-]\\d\\d(?::?\\d\\d)?)?)?", f = "(?:[T ](\\d\\d)(?:(\\d\\d)(?:(\\d\\d)(?:[.,](\\d+))?)?)?\\s*([Zz]|[+-]\\d\\d(?::?\\d\\d)?)?)?", p = RegExp(`^\\s*(\\d{4})(?:-(\\d\\d)(?:-(\\d\\d))?)?${d}\\s*$`), m = RegExp(`^\\s*(\\d{4})(\\d\\d)(\\d\\d)${f}\\s*$`);
function h(e) {
	if (!e) return;
	if (e.toUpperCase() === "Z") return 0;
	let t = /^([+-])(\d\d)(?::?(\d\d))?$/.exec(e);
	return t ? (t[1] === "-" ? -1 : 1) * (Number(t[2]) * 60 + Number(t[3] || 0)) : void 0;
}
function g({ year: e, month: t, day: n, hours: r, minutes: i, seconds: a, ms: o }) {
	return t >= 0 && t <= 11 && n >= 1 && n <= s(e, t) && (r >= 0 && r <= 23 || r === 24 && !i && !a && !o) && i >= 0 && i <= 59 && a >= 0 && a <= 59 && o >= 0 && o <= 999;
}
function _(e, t) {
	if (!g(e)) return null;
	let { year: n, month: r, day: a, hours: o, minutes: s, seconds: c, ms: l } = e, u;
	return t === void 0 ? (u = new Date(2e3, r, a, o, s, c, l), u.setFullYear(n)) : (u = new Date(Date.UTC(2e3, r, a, o, s, c, l)), u.setUTCFullYear(n), u = new Date(u.getTime() - t * i.minute)), u;
}
function v(e) {
	let t = p.exec(e) || m.exec(e);
	if (!t) return;
	let [, n, r, i, a, o, s, c, l] = t;
	return _({
		year: Number(n),
		month: r === void 0 ? 0 : Number(r) - 1,
		day: i === void 0 ? 1 : Number(i),
		hours: Number(a || 0),
		minutes: Number(o || 0),
		seconds: Number(s || 0),
		ms: c ? Math.trunc(Number(`0.${c}`) * 1e3) : 0
	}, h(l));
}
var y = /^\s*\d{4}-\d\d-\d\d(?:[T ]\d\d(?::\d\d)?)?/;
function b(e) {
	if (e == null || e === "") return null;
	let t;
	if (e instanceof Date) t = new Date(e.getTime());
	else if (typeof e == "number") t = new Date(e);
	else if (typeof e == "string") t = v(e) ?? (y.test(e) ? null : new Date(e));
	else if (typeof e?.toDate == "function") t = e.toDate();
	else return null;
	return t && !Number.isNaN(t.getTime()) ? t : null;
}
var x = /* @__PURE__ */ new Map();
function S(e) {
	let n = e || t;
	if (x.has(n)) return x.get(n);
	let r, i = (e) => {
		let t = (t, n) => new Intl.DateTimeFormat(e, {
			...t,
			timeZone: "UTC"
		}).format(n), n = Array.from({ length: 12 }, (e, t) => new Date(Date.UTC(2023, t, 15))), r = Array.from({ length: 7 }, (e, t) => new Date(Date.UTC(2023, 0, 1 + t))), i = (t, n) => new Intl.DateTimeFormat(e, {
			...t,
			day: "numeric",
			timeZone: "UTC"
		}).formatToParts(n).find((e) => e.type === "month")?.value;
		return {
			months: n.map((e) => t({ month: "long" }, e)),
			monthsShort: n.map((e) => t({ month: "short" }, e)),
			monthsInDate: n.map((e) => i({ month: "long" }, e)),
			monthsShortInDate: n.map((e) => i({ month: "short" }, e)),
			days: r.map((e) => t({ weekday: "long" }, e)),
			daysShort: r.map((e) => t({ weekday: "short" }, e))
		};
	};
	try {
		r = i(n);
	} catch {
		r = i(t);
	}
	return x.set(n, r), r;
}
var C = /\[([^\]]*)\]|YYYY|YY|MMMM|MMM|MM|M|DDDD|DDD|DD|D|dddd|ddd|dd|d|E|GGGG|GG|WW|W|Q|HH|H|hh|h|kk|k|mm|m|ss|s|S{1,9}|ZZ|Z|A|a|X|x|./g, w = /D{1,2}o?(?:\[[^\]]*\]|[^A-Za-z[\]]){1,3}MMMM?/, T = (e, t = 2) => String(Math.abs(e)).padStart(t, "0");
function E(e, t) {
	return `${e < 0 ? "-" : "+"}${T(Math.trunc(Math.abs(e) / 60))}${t}${T(Math.abs(e) % 60)}`;
}
function D(e, t = "YYYY-MM-DDTHH:mm:ssZ", { locale: n, utc: i = !1 } = {}) {
	let a = b(e);
	if (!a) return "";
	let o = i ? {
		year: a.getUTCFullYear(),
		month: a.getUTCMonth(),
		date: a.getUTCDate(),
		day: a.getUTCDay(),
		hours: a.getUTCHours(),
		minutes: a.getUTCMinutes(),
		seconds: a.getUTCSeconds(),
		ms: a.getUTCMilliseconds(),
		offset: 0
	} : {
		year: a.getFullYear(),
		month: a.getMonth(),
		date: a.getDate(),
		day: a.getDay(),
		hours: a.getHours(),
		minutes: a.getMinutes(),
		seconds: a.getSeconds(),
		ms: a.getMilliseconds(),
		offset: -a.getTimezoneOffset()
	}, s = i ? new Date(o.year, o.month, o.date) : a, u = S(r(n)), d = w.test(t), f = d ? u.monthsInDate : u.months, p = d ? u.monthsShortInDate : u.monthsShort, m = o.hours % 12 || 12;
	return t.replace(C, (e, t) => {
		switch (e) {
			case "YYYY": return T(o.year, 4);
			case "YY": return T(o.year % 100);
			case "MMMM": return f[o.month];
			case "MMM": return p[o.month];
			case "MM": return T(o.month + 1);
			case "M": return String(o.month + 1);
			case "DDDD": return T(c(s), 3);
			case "DDD": return String(c(s));
			case "DD": return T(o.date);
			case "D": return String(o.date);
			case "dddd": return u.days[o.day];
			case "ddd": return u.daysShort[o.day];
			case "dd": return u.daysShort[o.day].slice(0, 2);
			case "d": return String(o.day);
			case "E": return String(o.day || 7);
			case "GGGG": return T(l(s).year, 4);
			case "GG": return T(l(s).year % 100);
			case "WW": return T(l(s).week);
			case "W": return String(l(s).week);
			case "Q": return String(Math.ceil((o.month + 1) / 3));
			case "HH": return T(o.hours);
			case "H": return String(o.hours);
			case "hh": return T(m);
			case "h": return String(m);
			case "kk": return T(o.hours || 24);
			case "k": return String(o.hours || 24);
			case "mm": return T(o.minutes);
			case "m": return String(o.minutes);
			case "ss": return T(o.seconds);
			case "s": return String(o.seconds);
			case "ZZ": return E(o.offset, "");
			case "Z": return i ? "+00:00" : E(o.offset, ":");
			case "A": return o.hours < 12 ? "AM" : "PM";
			case "a": return o.hours < 12 ? "am" : "pm";
			case "X": return String(Math.floor(a.getTime() / 1e3));
			case "x": return String(a.getTime());
			default: return t === void 0 ? e[0] === "S" ? T(o.ms, 3).padEnd(e.length, "0").slice(0, e.length) : e : t;
		}
	});
}
var O = /\[([^\]]*)\]|YYYY|YY|MMMM|MMM|MM|M|DD|D|dddd|ddd|dd|d|HH|H|hh|h|kk|k|mm|m|ss|s|S{1,9}|ZZ|Z|A|a|X|x|./g, k = /\d\d?/, A = /[0-9]{0,256}['a-z -׿܀-퟿豈-﷏ﷰ-＇０-￯]{1,256}|[؀-ۿ/]{1,256}(\s*?[؀-ۿ]{1,256}){1,2}/i, j = {
	YYYY: /\d{1,4}/,
	YY: k,
	MMMM: A,
	MMM: A,
	MM: k,
	M: k,
	DD: k,
	D: k,
	dddd: A,
	ddd: A,
	dd: A,
	d: /\d/,
	HH: k,
	H: k,
	hh: k,
	h: k,
	kk: k,
	k,
	mm: k,
	m: k,
	ss: k,
	s: k,
	ZZ: /Z|[+-]\d\d:?\d\d/i,
	Z: /Z|[+-]\d\d:?\d\d/i,
	A: /[ap]\.?m?\.?/i,
	a: /[ap]\.?m?\.?/i,
	X: /[+-]?\d+(\.\d{1,3})?/,
	x: /[+-]?\d+/
};
function M(e) {
	return e[0] === "S" ? e.length <= 3 ? /\d{1,3}/ : /\d+/ : j[e];
}
var N = (e) => e.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&"), P = (e) => e.toLocaleLowerCase().replace(/\.$/, "");
function F(e, n) {
	let i = P(e);
	for (let e of [S(r(n)), S(t)]) for (let t of [
		e.months,
		e.monthsShort,
		e.monthsInDate,
		e.monthsShortInDate
	]) {
		let e = t.findIndex((e) => P(e) === i);
		if (e !== -1) return e;
	}
	return -1;
}
var I = (e) => e + (e > 68 ? 1900 : 2e3);
function L(e, t, { locale: n } = {}) {
	if (e instanceof Date) return b(e);
	if (e == null || !t) return null;
	let r = String(e), i = {}, a, o, s, c = !1;
	for (let [e, l] of [...t.matchAll(O)].map((e) => [e[0], e[1]])) {
		let t = l === void 0 ? M(e) : void 0, u = (t ?? new RegExp(N(l ?? e))).exec(r);
		if (!u || (r = r.slice(u.index + u[0].length), !t)) continue;
		c = !0;
		let d = u[0], f = Number(d);
		switch (e) {
			case "YYYY":
				i.year = d.length === 2 ? I(f) : f;
				break;
			case "YY":
				i.year = I(f);
				break;
			case "MMMM":
			case "MMM": {
				let e = F(d, n);
				i.month = e === -1 ? NaN : e;
				break;
			}
			case "MM":
			case "M":
				i.month = f - 1;
				break;
			case "DD":
			case "D":
				i.day = f;
				break;
			case "HH":
			case "H":
			case "hh":
			case "h":
				i.hours = f;
				break;
			case "kk":
			case "k":
				i.hours = f === 24 ? 0 : f;
				break;
			case "mm":
			case "m":
				i.minutes = f;
				break;
			case "ss":
			case "s":
				i.seconds = f;
				break;
			case "A":
			case "a":
				s = d.toLowerCase().startsWith("p");
				break;
			case "ZZ":
			case "Z":
				a = h(d.replace(/^([+-]\d\d)(\d\d)$/, "$1:$2"));
				break;
			case "X":
				o = f * 1e3;
				break;
			case "x":
				o = f;
				break;
			default: e[0] === "S" && (i.ms = Math.trunc(Number(`0.${d}`) * 1e3));
		}
	}
	if (!c) return null;
	if (o !== void 0) return b(o);
	s !== void 0 && i.hours !== void 0 && (s && i.hours < 12 ? i.hours += 12 : !s && i.hours === 12 && (i.hours = 0));
	let l = /* @__PURE__ */ new Date(), u = [
		l.getFullYear(),
		l.getMonth(),
		l.getDate()
	], d = [
		"year",
		"month",
		"day",
		"hours",
		"minutes",
		"seconds",
		"ms"
	], f = {}, p = 0;
	for (; p < 3 && i[d[p]] === void 0; p++) f[d[p]] = u[p];
	for (; p < 7; p++) f[d[p]] = i[d[p]] === void 0 ? +(p === 2) : i[d[p]];
	let m = _(f, a);
	return m && !Number.isNaN(m.getTime()) ? m : null;
}
var R = (e) => Math.sign(e) * Math.round(Math.abs(e));
function z(e, t, n) {
	let r = b(e);
	if (!r) return /* @__PURE__ */ new Date(NaN);
	let a = o(n);
	if (a === "ms") return new Date(r.getTime() + t);
	if (i[a] && a !== "day" && a !== "week") return new Date(r.getTime() + t * i[a]);
	if (a === "day" || a === "week") return r.setDate(r.getDate() + R(t * (a === "week" ? 7 : 1))), r;
	let c = R(t * (a === "year" ? 12 : 1)), l = r.getFullYear() * 12 + r.getMonth() + c, u = Math.floor(l / 12), d = l - u * 12;
	return r.setFullYear(u, d, Math.min(r.getDate(), s(u, d))), r;
}
function B(e, t, n = "ms") {
	let r = b(e), a = b(t);
	if (!r || !a) return NaN;
	let s = o(n);
	if (s === "month" || s === "year") throw Error(`Unsupported unit: ${n}`);
	let c = r.getTime() - a.getTime();
	if (s === "ms") return c;
	let l = (r.getTimezoneOffset() - a.getTimezoneOffset()) * i.minute, u = s === "day" || s === "week" ? (c - l) / i[s] : c / i[s];
	return Math.trunc(u) + 0;
}
function V(e, t) {
	let n = b(e);
	if (!n) return /* @__PURE__ */ new Date(NaN);
	switch (o(t)) {
		case "year": return new Date(new Date(n.getFullYear(), 0, 1).setFullYear(n.getFullYear()));
		case "month": return new Date(new Date(n.getFullYear(), n.getMonth(), 1).setFullYear(n.getFullYear()));
		case "day": return n.setHours(0, 0, 0, 0), n;
		case "hour": return n.setMinutes(0, 0, 0), n;
		case "minute": return n.setSeconds(0, 0), n;
		case "second": return n.setMilliseconds(0), n;
		default: throw Error(`Unsupported unit: ${t}`);
	}
}
function H(e, t) {
	return z(z(V(e, t), 1, t), -1, "ms");
}
function U(e, { hours: t, minutes: n, seconds: r, ms: i } = {}) {
	let a = b(e);
	return a ? (a.setHours(t ?? a.getHours(), n ?? a.getMinutes(), r ?? a.getSeconds(), i ?? a.getMilliseconds()), a) : /* @__PURE__ */ new Date(NaN);
}
//#endregion
export { z as addToDate, B as diffDates, H as endOfDate, D as formatDate, s as getDaysInMonth, u as getIsoWeek, L as parseDateByFormat, r as resolveLocale, U as setTimeOfDate, V as startOfDate, b as toDate };
