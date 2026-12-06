import { CALENDAR_DAY_FORMAT as e } from "../const/index.js";
import { addToDate as t, diffDates as n, formatDate as r, getIsoWeek as i, setTimeOfDate as a, startOfDate as o, toDate as s } from "../../utils/utilsDate.js";
import { get as c, isArray as l, isFunction as u, isNil as d, isPlainObject as f } from "lodash-es";
//#region src/ACalendar/utils/utils.js
function p(e) {
	return d(e) || e === "" ? null : s(e instanceof Date || typeof e == "number" ? e : String(e));
}
function m(t) {
	let n = p(t);
	return n ? r(n, e) : void 0;
}
function h({ date: e, firstDayOfWeek: n }) {
	let r = o(e, "day");
	return t(r, -((r.getDay() - n + 7) % 7), "days");
}
function g({ date: t, month: n, today: i }) {
	let a = r(t, e);
	return {
		key: a,
		date: new Date(t.getTime()),
		day: t.getDate(),
		isCurrentMonth: n === void 0 || t.getMonth() === n,
		isToday: a === i,
		isWeekend: t.getDay() === 0 || t.getDay() === 6
	};
}
function _({ month: n, firstDayOfWeek: i = 1 }) {
	let a = s(n).getMonth(), c = h({
		date: o(n, "month"),
		firstDayOfWeek: i
	}), l = r(/* @__PURE__ */ new Date(), e), u = [];
	for (let e = 0; e < 6; e++) {
		let e = [];
		for (let n = 0; n < 7; n++) e.push(g({
			date: c,
			month: a,
			today: l
		})), c = t(c, 1, "day");
		u.push(e);
	}
	return u;
}
function v({ date: n, firstDayOfWeek: i = 1 }) {
	let a = h({
		date: n,
		firstDayOfWeek: i
	}), o = r(/* @__PURE__ */ new Date(), e), s = [];
	for (let e = 0; e < 7; e++) s.push(g({
		date: a,
		today: o
	})), a = t(a, 1, "day");
	return s;
}
function y(e) {
	return e.getHours() * 60 + e.getMinutes();
}
function b({ events: e, minuteStart: t = 0, minuteEnd: n = 1440, minDuration: r = 15 }) {
	let i = e.map((e) => {
		let i = Math.min(Math.max(y(e.start), t), n - r);
		return {
			event: e,
			start: i,
			end: Math.min(Math.max(y(e.end), i + r), n),
			column: 0,
			columns: 1
		};
	}).sort((e, t) => e.start - t.start || t.end - e.end), a = [], o = -1, s = [], c = () => {
		a.forEach((e) => {
			e.columns = s.length;
		}), a = [], s = [];
	};
	return i.forEach((e) => {
		a.length && e.start >= o && (c(), o = -1);
		let t = s.findIndex((t) => t <= e.start);
		t === -1 && (t = s.length), s[t] = e.end, e.column = t, a.push(e), o = Math.max(o, e.end);
	}), c(), i;
}
function x({ week: e, events: t }) {
	let n = e[0].key, r = e[e.length - 1].key, i = {};
	e.forEach((e, t) => {
		i[e.key] = t;
	});
	let a = t.filter((e) => e.startDay <= r && e.endDay >= n).map((t) => {
		let a = t.startDay >= n, o = t.endDay <= r, s = a ? i[t.startDay] : 0;
		return {
			event: t,
			start: s,
			span: (o ? i[t.endDay] : e.length - 1) - s + 1,
			isStart: a,
			isEnd: o,
			lane: 0
		};
	}).sort((e, t) => e.start - t.start || t.span - e.span || e.event.startTime - t.event.startTime), o = [], s = e.map(() => 0);
	return a.forEach((t) => {
		let n = 0;
		for (; o[n] && o[n].slice(t.start, t.start + t.span).some(Boolean);) n++;
		o[n] = o[n] || e.map(() => !1);
		for (let e = t.start; e < t.start + t.span; e++) o[n][e] = !0, s[e]++;
		t.lane = n;
	}), {
		segments: a,
		countsByDay: s
	};
}
function S(e, t) {
	return u(t) ? t(e) : c(e, t);
}
var C = {
	daily: "days",
	weekly: "weeks",
	monthly: "months",
	yearly: "years"
}, w = 1e4;
function T(e) {
	if (!f(e) || !C[e.frequency]) return;
	let t = e.frequency === "weekly" && l(e.weekdays) ? [...new Set(e.weekdays.filter((e) => Number.isInteger(e) && e >= 0 && e <= 6))].sort() : [];
	return {
		frequency: e.frequency,
		interval: Math.max(1, Math.floor(e.interval) || 1),
		weekdays: t,
		until: m(e.until),
		count: e.count > 0 ? Math.floor(e.count) : void 0,
		exceptions: new Set((l(e.exceptions) ? e.exceptions : []).map(m).filter(Boolean))
	};
}
function* E({ start: e, recurrence: n }) {
	let r = C[n.frequency];
	if (!n.weekdays.length) {
		for (let i = 0; i < w; i++) yield t(e, i * n.interval, r);
		return;
	}
	let i = t(o(e, "day"), -e.getDay(), "days");
	for (let r = 0; r < w; r++) for (let o of n.weekdays) {
		let s = a(t(t(i, r * n.interval, "weeks"), o, "days"), {
			hours: e.getHours(),
			minutes: e.getMinutes(),
			seconds: e.getSeconds()
		});
		s.getTime() >= e.getTime() && (yield s);
	}
}
function D({ start: i, end: a, recurrence: o, rangeStart: c, rangeEnd: l }) {
	let u = s(i), d = n(a, u), f = [], p = 0;
	for (let n of E({
		start: u,
		recurrence: o
	})) {
		let i = r(n, e);
		if (p++, i > l || o.until && i > o.until || o.count && p > o.count) break;
		let a = t(n, d, "ms");
		r(a, "YYYY-MM-DD") >= c && !o.exceptions.has(i) && f.push({
			start: n,
			end: a,
			date: i
		});
	}
	return f;
}
function O({ start: e, recurrence: t, dayKey: n }) {
	let i = 0;
	for (let a of E({
		start: s(e),
		recurrence: t
	})) {
		if (r(a, "YYYY-MM-DD") >= n || t.count && i >= t.count) break;
		i++;
	}
	return i;
}
function k(e) {
	if (e.isRecurring) return {
		date: e.occurrenceDate,
		start: e.start,
		end: e.end
	};
}
function A({ item: e, index: t, keys: n, colorDefault: r }) {
	let i = p(S(e, n.keyStart));
	if (!i) return;
	let a = p(S(e, n.keyEnd));
	return (!a || a.getTime() < i.getTime()) && (a = i), {
		key: S(e, n.keyId) ?? t,
		label: S(e, n.keyLabel),
		color: S(e, n.keyColor) || r,
		isAllDay: !!S(e, n.keyIsAllDay),
		start: new Date(i.getTime()),
		end: new Date(a.getTime()),
		startDay: m(i),
		endDay: m(a),
		startTime: i.getTime(),
		recurrence: T(S(e, n.keyRecurrence)),
		status: M(S(e, n.keyStatus)),
		location: S(e, n.keyLocation),
		description: S(e, n.keyDescription),
		item: e
	};
}
var j = ["tentative", "cancelled"];
function M(e) {
	let t = String(e ?? "").toLowerCase();
	return j.indexOf(t) === -1 ? void 0 : t;
}
function N(e) {
	let t = e.find((e) => e.date.getDay() === 4) || e[0];
	return t ? i(t.date) : void 0;
}
//#endregion
export { j as CALENDAR_STATUSES, O as countOccurrencesBefore, S as getItemValue, y as getMinutesOfDay, k as getOccurrenceInfo, D as getOccurrences, b as getTimedLayout, v as getWeekDays, N as getWeekNumber, x as getWeekSegments, _ as getWeeks, A as normalizeEventItem, T as normalizeRecurrence, M as normalizeStatus, p as toCalendarDate, m as toDayKey };
