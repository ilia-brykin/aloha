import { addToDate as e, formatDate as t } from "../../utils/utilsDate.js";
import { normalizeStatus as n } from "./utils.js";
import { WINDOWS_TIME_ZONES as r } from "./windowsTimeZones.js";
import { isFunction as i } from "lodash-es";
//#region src/ACalendar/utils/icsParse.js
var a = [
	"SU",
	"MO",
	"TU",
	"WE",
	"TH",
	"FR",
	"SA"
], o = {
	DAILY: "daily",
	WEEKLY: "weekly",
	MONTHLY: "monthly",
	YEARLY: "yearly"
}, s = ["WKST"];
function c(e) {
	return String(e ?? "").replace(/\r\n|\r/g, "\n").replace(/\n[ \t]/g, "").split("\n").filter((e) => e.trim() !== "");
}
function l(e) {
	return e.replace(/\\([\\;,nN])/g, (e, t) => t === "n" || t === "N" ? "\n" : t);
}
function u(e) {
	let t = !1, n = 0;
	for (; n < e.length; n++) if (e[n] === "\"") t = !t;
	else if (e[n] === ":" && !t) break;
	let [r, ...i] = e.slice(0, n).split(/;(?=(?:[^"]*"[^"]*")*[^"]*$)/);
	return {
		name: r.toUpperCase(),
		params: Object.fromEntries(i.map((e) => {
			let [t, ...n] = e.split("=");
			return [t.toUpperCase(), n.join("=").replace(/^"|"$/g, "")];
		})),
		value: e.slice(n + 1)
	};
}
function d(e) {
	let t = [], n = [], r = null;
	return e.forEach((e) => {
		let i = u(e);
		i.name === "BEGIN" ? (n.push(i.value.toUpperCase()), i.value.toUpperCase() === "VEVENT" && (r = [])) : i.name === "END" ? n.pop() === "VEVENT" && r && (t.push(r), r = null) : r && n[n.length - 1] === "VEVENT" && r.push(i);
	}), t;
}
function f(e, t) {
	let n = {};
	return new Intl.DateTimeFormat("en-US", {
		timeZone: e,
		hourCycle: "h23",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit"
	}).formatToParts(new Date(t)).forEach((e) => {
		n[e.type] = e.value;
	}), Date.UTC(+n.year, n.month - 1, +n.day, +n.hour, +n.minute, +n.second) - t;
}
function p(e, t) {
	let n = Date.UTC(e.year, e.month, e.day, e.hours, e.minutes, e.seconds), r = n - f(t, n);
	return r = n - f(t, r), new Date(r);
}
function m({ value: e, params: t }, n) {
	let i = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/i.exec(e.trim());
	if (!i) return;
	let a = {
		year: +i[1],
		month: i[2] - 1,
		day: +i[3],
		hours: +(i[4] || 0),
		minutes: +(i[5] || 0),
		seconds: +(i[6] || 0)
	};
	if (t.VALUE === "DATE" || !i[4]) return {
		isDate: !0,
		date: new Date(a.year, a.month, a.day)
	};
	if (i[7]) return {
		isDate: !1,
		date: new Date(Date.UTC(a.year, a.month, a.day, a.hours, a.minutes, a.seconds))
	};
	if (t.TZID) {
		let e = r[t.TZID.trim()] || t.TZID.trim();
		try {
			return {
				isDate: !1,
				date: p(a, e)
			};
		} catch {
			n("timeZoneUnknown", t.TZID);
		}
	}
	return {
		isDate: !1,
		date: new Date(a.year, a.month, a.day, a.hours, a.minutes, a.seconds)
	};
}
function h(e) {
	let t = /^([+-])?P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/i.exec(e.trim());
	if (!t) return;
	let [, n, r, i, a, o, s] = t, c = ((((+r || 0) * 7 + (+i || 0)) * 24 + (+a || 0)) * 60 + (+o || 0)) * 6e4 + (+s || 0) * 1e3;
	return n === "-" ? -c : c;
}
function g(e, n, r) {
	let i = Object.fromEntries(e.split(";").filter(Boolean).map((e) => {
		let [t, ...n] = e.split("=");
		return [t.toUpperCase(), n.join("=").toUpperCase()];
	})), c = o[i.FREQ];
	if (!c) return { unsupported: !0 };
	let l = n, u = { frequency: c };
	return Object.keys(i).some((e) => {
		switch (e) {
			case "FREQ": return !1;
			case "INTERVAL": return u.interval = Math.max(1, parseInt(i.INTERVAL, 10) || 1), !1;
			case "COUNT": return u.count = parseInt(i.COUNT, 10) || void 0, !1;
			case "UNTIL": {
				let e = m({
					value: i.UNTIL,
					params: {}
				}, r);
				return u.until = e ? t(e.date, "YYYY-MM-DD") : void 0, !1;
			}
			case "BYDAY": {
				let e = i.BYDAY.split(",").map((e) => a.indexOf(e));
				return c !== "weekly" || e.some((e) => e === -1) ? !0 : (u.weekdays = e, !1);
			}
			case "BYMONTHDAY": return !["monthly", "yearly"].includes(c) || i.BYMONTHDAY !== String(l.getDate());
			case "BYMONTH": return c !== "yearly" || i.BYMONTH !== String(l.getMonth() + 1);
			default: return s.indexOf(e) === -1;
		}
	}) ? { unsupported: !0 } : { recurrence: u };
}
var _ = (e) => t(e, "YYYY-MM-DD"), v = (e) => t(e, "YYYY-MM-DD[T]HH:mm:ss");
function y(t, r) {
	let i = (e) => t.find((t) => t.name === e), a = (e) => i(e) ? l(i(e).value) : void 0, o = a("UID"), s = a("SUMMARY") ?? "", c = {
		uid: o,
		label: s
	}, u = (e, t) => r({
		...c,
		code: e,
		value: t
	}), d = i("DTSTART") && m(i("DTSTART"), (e, t) => u(e, t));
	if (!d) return { skipped: {
		...c,
		code: "noStart"
	} };
	let f;
	if (i("DTEND")) f = m(i("DTEND"), (e, t) => u(e, t))?.date;
	else if (i("DURATION")) {
		let e = h(i("DURATION").value);
		f = e === void 0 ? void 0 : new Date(d.date.getTime() + e);
	}
	let p = {
		uid: o,
		label: s,
		isAllDay: d.isDate,
		status: n(a("STATUS"))
	};
	d.isDate ? (p.start = _(d.date), p.end = _(f && f > d.date ? e(f, -1, "day") : d.date)) : (p.start = v(d.date), f && f > d.date && (p.end = v(f)));
	let y = a("DESCRIPTION"), b = a("LOCATION");
	if (y && (p.description = y), b && (p.location = b), i("RRULE")) {
		let e = g(i("RRULE").value, d.date, (e, t) => u(e, t));
		if (e.unsupported) u("rruleNotSupported", i("RRULE").value);
		else {
			let n = t.filter((e) => e.name === "EXDATE").flatMap((e) => e.value.split(",").map((t) => m({
				value: t,
				params: e.params
			}, (e, t) => u(e, t)))).filter(Boolean).map((e) => _(e.date));
			p.recurrence = {
				...e.recurrence,
				...n.length ? { exceptions: [...new Set(n)].sort() } : {}
			};
		}
	}
	let x = i("RECURRENCE-ID") && m(i("RECURRENCE-ID"), () => {});
	return x && (p.recurrenceIdDay = _(x.date)), { event: p };
}
function b(e, t) {
	let n = (e, t) => i(e) || !e ? t : e, r = {
		[n(t.keyId, "id")]: e.id,
		[n(t.keyLabel, "label")]: e.label,
		[n(t.keyStart, "start")]: e.start
	};
	return e.end !== void 0 && (r[n(t.keyEnd, "end")] = e.end), e.isAllDay && (r[n(t.keyIsAllDay, "isAllDay")] = !0), e.recurrence && (r[n(t.keyRecurrence, "recurrence")] = e.recurrence), e.status && (r[n(t.keyStatus, "status")] = e.status), e.description && (r.description = e.description), e.location && (r.location = e.location), r;
}
function x(e, { keyEnd: t = "end", keyId: n = "id", keyIsAllDay: r = "isAllDay", keyLabel: i = "label", keyRecurrence: a = "recurrence", keyStart: o = "start", keyStatus: s = "status" } = {}) {
	let l = {
		keyEnd: t,
		keyId: n,
		keyIsAllDay: r,
		keyLabel: i,
		keyRecurrence: a,
		keyStart: o,
		keyStatus: s
	}, u = [], f = [], p = [];
	d(c(e)).forEach((e) => {
		let t = y(e, (e) => f.push(e));
		t.skipped ? u.push(t.skipped) : p.push(t.event);
	});
	let m = {};
	p.forEach((e) => {
		e.recurrence && !e.recurrenceIdDay && e.uid && (m[e.uid] = e);
	});
	let h = /* @__PURE__ */ new Set(), g = (e, t) => {
		let n = e ?? `ics_${t}`;
		for (let r = 2; h.has(n); r++) n = `${e ?? `ics_${t}`}_${r}`;
		return h.add(n), n;
	};
	return {
		events: p.map((e, t) => {
			if (e.recurrenceIdDay) {
				let n = m[e.uid];
				return n && (n.recurrence.exceptions = [.../* @__PURE__ */ new Set([...n.recurrence.exceptions || [], e.recurrenceIdDay])].sort()), {
					...e,
					id: g(e.uid ? `${e.uid}_${e.recurrenceIdDay}` : void 0, t)
				};
			}
			return {
				...e,
				id: g(e.uid, t)
			};
		}).map((e) => b(e, l)),
		skipped: u,
		warnings: f
	};
}
//#endregion
export { x as parseCalendarIcs };
