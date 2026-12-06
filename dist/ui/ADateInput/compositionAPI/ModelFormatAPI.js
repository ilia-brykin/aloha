import { fromIsoAny as e, fromIsoTime as t, isValidDateParts as n, isValidTimeParts as r, toIsoTime as i, toIsoUnit as a } from "../utils/dateUtils.js";
import { computed as o, toRef as s } from "vue";
import { escapeRegExp as c, isDate as l, isNumber as u, isString as d } from "lodash-es";
//#region src/ui/ADateInput/compositionAPI/ModelFormatAPI.js
var f = /YYYY|MM|DD|HH|mm|ss/g, p = {
	YYYY: "year",
	MM: "month",
	DD: "day",
	HH: "hours",
	mm: "minutes",
	ss: "seconds"
};
function m(e, t) {
	return t.replace(f, (t) => `${e[p[t]] ?? 0}`.padStart(t === "YYYY" ? 4 : 2, "0"));
}
function h(e, t) {
	let i = [], a = t.split(f).map(c), o = t.match(f) || [], s = a[0];
	o.forEach((e, t) => {
		i.push(p[e]), s += `(\\d{${e === "YYYY" ? 4 : 2}})${a[t + 1]}`;
	});
	let l = RegExp(`^${s}$`).exec(`${e}`.trim());
	if (!l) return null;
	let u = {
		year: 1970,
		month: 1,
		day: 1,
		hours: 0,
		minutes: 0,
		seconds: 0
	};
	return i.forEach((e, t) => {
		u[e] = +l[t + 1];
	}), n(u) && r(u) ? u : null;
}
function g(n, { hasDate: r = o(() => !0), hasTime: c = o(() => !1), unit: f = o(() => "day") }) {
	let p = s(n, "modelFormat"), g = s(n, "utc"), _ = s(n, "withSeconds"), v = o(() => !r.value), y = o(() => r.value && c.value), b = (e) => {
		if (v.value) return i(e, _.value);
		let t = a(e, f.value);
		return y.value ? `${t}T${i(e, _.value)}` : t;
	}, x = (e) => Number.isNaN(e.getTime()) ? null : b({
		year: e.getFullYear(),
		month: e.getMonth() + 1,
		day: e.getDate(),
		hours: e.getHours(),
		minutes: e.getMinutes(),
		seconds: e.getSeconds()
	}), S = (n) => {
		let r = t(n) || {
			hours: 0,
			minutes: 0,
			seconds: 0
		};
		return v.value ? r : {
			...e(n),
			...r
		};
	}, C = (e) => {
		let t = S(e);
		return new Date(t.year, t.month - 1, t.day, t.hours, t.minutes, t.seconds);
	}, w = (e) => ({
		year: e.getUTCFullYear(),
		month: e.getUTCMonth() + 1,
		day: e.getUTCDate(),
		hours: e.getUTCHours(),
		minutes: e.getUTCMinutes(),
		seconds: e.getUTCSeconds()
	}), T = o(() => {
		let e = p.value || "iso";
		return f.value === "week" && e !== "timestamp" && e !== "date" || v.value && (e === "timestamp" || e === "date") ? "iso" : e;
	}), E = o(() => g.value && y.value);
	return {
		fromModelValue: (e) => {
			if (e == null || e === "") return null;
			if (u(e) || l(e)) return x(new Date(e));
			if (!d(e)) return null;
			let t = T.value;
			if (t === "iso" || t === "timestamp" || t === "date") return E.value && /(Z|[+-]\d{2}:?\d{2})$/.test(e) ? x(new Date(e)) : e;
			let n = h(e, t);
			return n ? E.value ? x(new Date(Date.UTC(n.year, n.month - 1, n.day, n.hours, n.minutes, n.seconds))) : b(n) : null;
		},
		toModelValue: (e) => {
			if (!e) return null;
			let t = T.value;
			return t === "iso" ? E.value ? C(e).toISOString().replace(/\.\d{3}Z$/, "Z") : e : t === "timestamp" ? C(e).getTime() : t === "date" ? C(e) : m(E.value ? w(C(e)) : S(e), t);
		}
	};
}
//#endregion
export { g as default, m as formatByTokens, h as parseByTokens };
