import { getCalendarIcs as e } from "../utils/ics.js";
import { computed as t, toRef as n } from "vue";
//#region src/ACalendar/compositionAPI/ExportAPI.js
function r(r, { keys: i = t(() => ({})) }) {
	let a = n(r, "events"), o = ({ calendarName: t, uidDomain: n } = {}) => e({
		events: a.value,
		calendarName: t,
		uidDomain: n,
		...i.value
	});
	return {
		downloadIcs: ({ fileName: e = "calendar.ics", calendarName: t, uidDomain: n } = {}) => {
			let r = new Blob([o({
				calendarName: t,
				uidDomain: n
			})], { type: "text/calendar;charset=utf-8" }), i = URL.createObjectURL(r), a = document.createElement("a");
			a.href = i, a.download = e, document.body.appendChild(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(i));
		},
		getIcs: o
	};
}
//#endregion
export { r as default };
