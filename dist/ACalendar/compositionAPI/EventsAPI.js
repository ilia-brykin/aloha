import { getOccurrences as e, getWeekSegments as t, normalizeEventItem as n, toDayKey as r } from "../utils/utils.js";
import { CALENDAR_COLORS as i } from "../const/index.js";
import { computed as a, toRef as o } from "vue";
// src/ACalendar/compositionAPI/EventsAPI.js
function s(s, { range: c = a(() => ({})), weeks: l = a(() => []) }) {
	let u = o(s, "colorDefault"), d = o(s, "events"), f = o(s, "keyColor"), p = o(s, "keyDescription"), m = o(s, "keyLocation"), h = o(s, "keyStatus"), g = o(s, "keyEnd"), _ = o(s, "keyId"), v = o(s, "keyIsAllDay"), y = o(s, "keyLabel"), b = o(s, "keyRecurrence"), x = o(s, "keyStart"), S = o(s, "maxEventsPerDay"), C = a(() => ({
		keyColor: f.value,
		keyDescription: p.value,
		keyLocation: m.value,
		keyStatus: h.value,
		keyEnd: g.value,
		keyId: _.value,
		keyIsAllDay: v.value,
		keyLabel: y.value,
		keyRecurrence: b.value,
		keyStart: x.value
	})), w = a(() => {
		let t = [];
		return (d.value || []).forEach((i, a) => {
			let o = n({
				item: i,
				index: a,
				keys: C.value,
				colorDefault: u.value
			});
			if (!o) return;
			o.baseKey = o.key;
			let s = o.recurrence;
			s ? e({
				start: o.start,
				end: o.end,
				recurrence: s,
				rangeStart: c.value.start,
				rangeEnd: c.value.end
			}).forEach((e) => {
				t.push({
					...o,
					key: `${o.key}__${e.date}`,
					start: e.start,
					end: e.end,
					startDay: e.date,
					endDay: r(e.end),
					startTime: e.start.getTime(),
					isRecurring: !0,
					occurrenceDate: e.date
				});
			}) : t.push(o);
		}), t;
	}), T = a(() => S.value > 0);
	return {
		eventsNormalized: w,
		keys: C,
		getEventColorAttributes: (e) => i.indexOf(e.color) === -1 ? {
			class: "a_calendar__event_custom",
			style: { "--a_calendar_event_accent": e.color }
		} : { class: `a_calendar__event_${e.color}` },
		getEventsForDay: (e) => w.value.filter((t) => t.startDay <= e && t.endDay >= e).sort((e, t) => e.startTime - t.startTime),
		weeksWithEvents: a(() => l.value.map((e) => {
			let { segments: n, countsByDay: r } = t({
				week: e,
				events: w.value
			}), i = T.value ? n.filter((e) => e.lane < S.value) : n, a = e.map(() => 0);
			i.forEach((e) => {
				for (let t = e.start; t < e.start + e.span; t++) a[t]++;
			});
			let o = i.reduce((e, t) => Math.max(e, t.lane + 1), 0);
			return {
				key: e[0].key,
				days: e.map((e, t) => ({
					...e,
					eventsCount: r[t],
					hiddenCount: r[t] - a[t]
				})),
				segments: i,
				lanesCount: T.value ? S.value : Math.max(1, o)
			};
		}))
	};
}
export { s as default };
