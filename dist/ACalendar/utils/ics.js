import { addToDate as e, endOfDate as t, formatDate as n, setTimeOfDate as r } from "../../utils/utilsDate.js";
import { normalizeEventItem as i } from "./utils.js";
//#region src/ACalendar/utils/ics.js
var a = [
	"SU",
	"MO",
	"TU",
	"WE",
	"TH",
	"FR",
	"SA"
], o = "YYYYMMDD", s = "YYYYMMDD[T]HHmmss[Z]", c = "YYYYMMDD[T]HHmmss", l = 75;
function u(e) {
	return String(e ?? "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}
function d(e) {
	let t = new TextEncoder(), n = [], r = "", i = 0;
	for (let a of e) {
		let e = t.encode(a).length, o = n.length ? 74 : l;
		i + e > o && (n.push(r), r = "", i = 0), r += a, i += e;
	}
	return n.push(r), n.join("\r\n ");
}
var f = (e) => n(e, s, { utc: !0 }), p = (e, t) => e.recurrence ? n(t, c) : f(t);
function m(e) {
	let r = e.recurrence, i = [`FREQ=${r.frequency.toUpperCase()}`];
	return r.interval > 1 && i.push(`INTERVAL=${r.interval}`), r.weekdays.length && i.push(`BYDAY=${r.weekdays.map((e) => a[e]).join(",")}`), r.count && i.push(`COUNT=${r.count}`), r.until && i.push(`UNTIL=${e.isAllDay ? n(r.until, o) : p(e, t(r.until, "day"))}`), `RRULE:${i.join(";")}`;
}
function h(e) {
	return [...e.recurrence.exceptions].sort().map((t) => {
		if (e.isAllDay) return `EXDATE;VALUE=DATE:${n(t, o)}`;
		let i = e.start;
		return `EXDATE:${p(e, r(t, {
			hours: i.getHours(),
			minutes: i.getMinutes(),
			seconds: i.getSeconds()
		}))}`;
	});
}
function g({ event: t, uidDomain: r, stamp: i }) {
	let a = [
		"BEGIN:VEVENT",
		`UID:${u(`${t.key}@${r}`)}`,
		`DTSTAMP:${i}`
	];
	return t.isAllDay ? (a.push(`DTSTART;VALUE=DATE:${n(t.startDay, o)}`), a.push(`DTEND;VALUE=DATE:${n(e(t.endDay, 1, "day"), o)}`)) : (a.push(`DTSTART:${p(t, t.start)}`), t.end > t.start && a.push(`DTEND:${p(t, t.end)}`)), a.push(`SUMMARY:${u(t.label)}`), t.status && a.push(`STATUS:${t.status.toUpperCase()}`), t.location && a.push(`LOCATION:${u(t.location)}`), t.description && a.push(`DESCRIPTION:${u(t.description)}`), t.recurrence && (a.push(m(t)), a.push(...h(t))), a.push("END:VEVENT"), a;
}
function _({ events: e = [], calendarName: t, uidDomain: n = "aloha-vue", now: r = /* @__PURE__ */ new Date(), keyColor: a = "color", keyEnd: o = "end", keyId: s = "id", keyIsAllDay: c = "isAllDay", keyLabel: l = "label", keyRecurrence: p = "recurrence", keyStart: m = "start", keyStatus: h = "status", keyLocation: _ = "location", keyDescription: v = "description" } = {}) {
	let y = {
		keyColor: a,
		keyDescription: v,
		keyEnd: o,
		keyId: s,
		keyIsAllDay: c,
		keyLabel: l,
		keyLocation: _,
		keyRecurrence: p,
		keyStart: m,
		keyStatus: h
	}, b = f(r), x = [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//aloha-vue//ACalendar//EN",
		"CALSCALE:GREGORIAN"
	];
	return t && x.push(`X-WR-CALNAME:${u(t)}`), (e || []).forEach((e, t) => {
		let r = i({
			item: e,
			index: t,
			keys: y
		});
		r && x.push(...g({
			event: r,
			uidDomain: n,
			stamp: b
		}));
	}), x.push("END:VCALENDAR"), `${x.map(d).join("\r\n")}\r\n`;
}
//#endregion
export { _ as getCalendarIcs };
