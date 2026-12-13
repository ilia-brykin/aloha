import { addToDate as e, diffDates as t, formatDate as n, startOfDate as r, toDate as i } from "../../utils/utilsDate.js";
import { countOccurrencesBefore as a, normalizeRecurrence as o, toDayKey as s } from "./utils.js";
import { isNil as c, omitBy as l } from "lodash-es";
//#region src/ACalendar/utils/series.js
var u = {
	keyEnd: "end",
	keyId: "id",
	keyIsAllDay: "isAllDay",
	keyRecurrence: "recurrence",
	keyStart: "start"
}, d = (e, t) => n(e, t ? "YYYY-MM-DD" : "YYYY-MM-DD[T]HH:mm:ss"), f = (e) => l(e, (e) => c(e) || Array.isArray(e) && !e.length);
function p(e, t, { keyRecurrence: n = u.keyRecurrence } = {}) {
	let r = e[n] || {};
	return {
		...e,
		[n]: {
			...r,
			exceptions: [.../* @__PURE__ */ new Set([...r.exceptions || [], s(t)])].sort()
		}
	};
}
function m({ item: e, occurrence: t, start: n = t.start, end: r = t.end, id: i, ...a }) {
	let o = {
		...u,
		...a
	}, s = !!e[o.keyIsAllDay], c = {
		...e,
		[o.keyId]: i ?? `${e[o.keyId]}_${t.date}`,
		[o.keyStart]: d(n, s),
		[o.keyEnd]: d(r, s)
	};
	return delete c[o.keyRecurrence], {
		series: p(e, t.date, { keyRecurrence: o.keyRecurrence }),
		event: c
	};
}
function h({ item: t, occurrence: n, start: r = n.start, end: i = n.end, id: c, ...l }) {
	let p = {
		...u,
		...l
	}, m = !!t[p.keyIsAllDay], h = t[p.keyRecurrence] || {}, g = a({
		start: t[p.keyStart],
		recurrence: o(h),
		dayKey: n.date
	}), _ = h.exceptions || [], v = {
		...t,
		[p.keyId]: c ?? `${t[p.keyId]}_${n.date}`,
		[p.keyStart]: d(r, m),
		[p.keyEnd]: d(i, m),
		[p.keyRecurrence]: f({
			...h,
			count: h.count ? h.count - g : void 0,
			exceptions: _.filter((e) => s(e) >= n.date)
		})
	};
	return g ? {
		before: {
			...t,
			[p.keyRecurrence]: f({
				...h,
				count: h.count ? g : void 0,
				until: h.count ? void 0 : d(e(n.date, -1, "day"), !0),
				exceptions: _.filter((e) => s(e) < n.date)
			})
		},
		after: v
	} : {
		before: null,
		after: v
	};
}
function g({ item: n, occurrence: a, start: o = a.start, end: s = a.end, ...c }) {
	let l = {
		...u,
		...c
	}, p = !!n[l.keyIsAllDay], m = n[l.keyRecurrence] || {}, h = t(o, a.start), g = t(r(o, "day"), r(a.start, "day"), "days"), _ = e(i(n[l.keyStart]), h, "ms"), v = e(_, t(s, o), "ms");
	return {
		...n,
		[l.keyStart]: d(_, p),
		[l.keyEnd]: d(v, p),
		[l.keyRecurrence]: f({
			...m,
			weekdays: m.weekdays?.map((e) => ((e + g) % 7 + 7) % 7).sort(),
			exceptions: m.exceptions?.map((t) => d(e(t, g, "days"), !0))
		})
	};
}
//#endregion
export { p as addCalendarException, m as detachCalendarOccurrence, g as moveCalendarSeries, h as splitCalendarSeries };
