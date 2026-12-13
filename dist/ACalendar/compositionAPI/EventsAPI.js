import { CALENDAR_COLORS as e } from "../const/index.js";
import { getOccurrences as t, getWeekSegments as n, normalizeEventItem as r, toDayKey as i } from "../utils/utils.js";
import { computed as a, toRef as o } from "vue";
//#region src/ACalendar/compositionAPI/EventsAPI.js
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
		let e = [];
		return (d.value || []).forEach((n, a) => {
			let o = r({
				item: n,
				index: a,
				keys: C.value,
				colorDefault: u.value
			});
			if (!o) return;
			o.baseKey = o.key;
			let s = o.recurrence;
			s ? t({
				start: o.start,
				end: o.end,
				recurrence: s,
				rangeStart: c.value.start,
				rangeEnd: c.value.end
			}).forEach((t) => {
				e.push({
					...o,
					key: `${o.key}__${t.date}`,
					start: t.start,
					end: t.end,
					startDay: t.date,
					endDay: i(t.end),
					startTime: t.start.getTime(),
					isRecurring: !0,
					occurrenceDate: t.date
				});
			}) : e.push(o);
		}), e;
	}), T = a(() => S.value > 0);
	return {
		eventsNormalized: w,
		keys: C,
		getEventColorAttributes: (t) => e.indexOf(t.color) === -1 ? {
			class: "a_calendar__event_custom",
			style: { "--a_calendar_event_accent": t.color }
		} : { class: `a_calendar__event_${t.color}` },
		getEventsForDay: (e) => w.value.filter((t) => t.startDay <= e && t.endDay >= e).sort((e, t) => e.startTime - t.startTime),
		weeksWithEvents: a(() => l.value.map((e) => {
			let { segments: t, countsByDay: r } = n({
				week: e,
				events: w.value
			}), i = T.value ? t.filter((e) => e.lane < S.value) : t, a = e.map(() => 0);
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
//#endregion
export { s as default };
