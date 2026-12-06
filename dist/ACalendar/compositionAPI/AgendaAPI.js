import { computed as e } from "vue";
//#region src/ACalendar/compositionAPI/AgendaAPI.js
function t(t, { agendaDays: n = e(() => []), getEventsForDay: r = () => [] }) {
	return { agendaGroups: e(() => n.value.map((e) => ({
		day: e,
		events: r(e.key).slice().sort((e, t) => {
			let n = e.isAllDay || e.startDay !== e.endDay;
			return (t.isAllDay || t.startDay !== t.endDay) - n || e.startTime - t.startTime;
		})
	})).filter((e) => e.events.length)) };
}
//#endregion
export { t as default };
