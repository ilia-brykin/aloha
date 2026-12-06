import e from "../../ATranslation/compositionAPI/ATranslationAPI.js";
import { getTranslatedText as t } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { computed as n } from "vue";
//#region src/ACalendar/compositionAPI/TextsAPI.js
function r(r = {}) {
	let { language: i } = e(), a = n(() => r.locale || i.value), o = n(() => new Intl.DateTimeFormat(a.value || void 0, {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric"
	})), s = n(() => new Intl.DateTimeFormat(a.value || void 0, {
		day: "numeric",
		month: "short"
	})), c = n(() => new Intl.DateTimeFormat(a.value || void 0, {
		hour: "2-digit",
		minute: "2-digit"
	})), l = (e) => e.isAllDay ? "" : c.value.format(e.start), u = (e, { isDisabled: n = !1 } = {}) => {
		let r = [o.value.format(e.date)];
		return e.eventsCount && r.push(t({
			placeholder: "_A_CALENDAR_EVENTS_{{count}}_",
			extra: { count: e.eventsCount }
		})), n && r.push(t({ placeholder: "_A_CALENDAR_DAY_DISABLED_" })), r.join(", ");
	}, d = (e, t) => `${s.value.format(e)}${t ? "" : ` ${c.value.format(e)}`}`, f = (e) => {
		let n = "";
		e.startDay === e.endDay ? !e.isAllDay && e.end > e.start && (n = c.value.format(e.end)) : n = d(e.end, e.isAllDay);
		let r = e.isRecurring ? `, ${t({ placeholder: "_A_CALENDAR_RECURRING_" })}` : "", i = e.status ? `, ${t({ placeholder: `_A_CALENDAR_STATUS_${e.status.toUpperCase()}_` })}` : "";
		return `${e.label}, ${d(e.start, e.isAllDay)}${n ? ` – ${n}` : ""}${r}${i}`;
	}, p = (e) => t({
		placeholder: "_A_CALENDAR_MORE_{{count}}_",
		extra: { count: e }
	}), m = (e) => `${c.value.format(e.start)} – ${c.value.format(e.end)}`, h = (e) => c.value.format(new Date(2e3, 0, 1, e)), g = (e, n) => t({
		placeholder: e,
		extra: n
	}), _ = (e) => {
		let t = (t) => e.isAllDay ? "" : `, ${c.value.format(t)}`;
		if (e.startDay !== e.endDay) return `${o.value.format(e.start)}${t(e.start)} – ${o.value.format(e.end)}${t(e.end)}`;
		let n = !e.isAllDay && e.end > e.start ? ` – ${c.value.format(e.end)}` : "";
		return `${o.value.format(e.start)}${t(e.start)}${n}`;
	}, v = n(() => new Intl.DateTimeFormat(a.value || void 0, {
		weekday: "short",
		day: "numeric",
		month: "short"
	}));
	return {
		getPopoverTimeText: _,
		getAgendaDayText: (e) => v.value.format(e.date),
		getAgendaTimeText: (e) => e.startDay === e.endDay ? e.isAllDay ? t({ placeholder: "_A_CALENDAR_ALL_DAY_" }) : e.end > e.start ? m(e) : c.value.format(e.start) : `${s.value.format(e.start)} – ${s.value.format(e.end)}`,
		getDayAriaLabel: u,
		getEventAriaLabel: f,
		getEventTimeRangeText: m,
		getEventTimeText: l,
		getHourText: h,
		getMoreText: p,
		getText: g
	};
}
//#endregion
export { r as default };
