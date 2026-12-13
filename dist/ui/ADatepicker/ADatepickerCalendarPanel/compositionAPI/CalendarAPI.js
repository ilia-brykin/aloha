import { isValidDate as e } from "../../utils/index.js";
import { ref as t, toRef as n } from "vue";
//#region src/ui/ADatepicker/ADatepickerCalendarPanel/compositionAPI/CalendarAPI.js
function r(r) {
	let i = n(r, "defaultValue"), a = n(r, "focusStartDate"), o = n(r, "startDate"), s = n(r, "value"), c = t(void 0), l = t(void 0), u = t(void 0), d = (t) => t ? new Date(t) : i.value && e(i.value) ? new Date(i.value) : /* @__PURE__ */ new Date();
	return {
		calendarMonth: c,
		calendarYear: l,
		firstYear: u,
		getNow: d,
		initCalendarValues: () => {
			let e;
			e = a.value && o.value ? d(o.value) : s.value ? d(s.value) : o.value ? d(o.value) : d(), l.value = e.getFullYear(), c.value = e.getMonth(), u.value = Math.floor(l.value / 10) * 10;
		}
	};
}
//#endregion
export { r as default };
