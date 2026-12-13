import { CALENDAR_DAY_FORMAT as e } from "../const/index.js";
import { addToDate as t, formatDate as n } from "../../utils/utilsDate.js";
import { computed as r, nextTick as i, ref as a, toRef as o } from "vue";
//#region src/ACalendar/compositionAPI/FocusAPI.js
function s(s, { goToDate: c = () => {}, focusableDayKeys: l = r(() => []), isDayVisible: u = () => !0, isTimeGridView: d = r(() => !1), modelValueKey: f = r(() => void 0) }) {
	let p = o(s, "firstDayOfWeek"), m = a(void 0), h = {}, g = (e, t) => {
		t ? h[e] = t : delete h[e];
	}, _ = r(() => [
		m.value,
		f.value,
		n(/* @__PURE__ */ new Date(), "YYYY-MM-DD")
	].find((e) => l.value.indexOf(e) !== -1) || l.value[0]), v = async (e) => {
		m.value = e, l.value.indexOf(e) === -1 && c(e), await i(), h[e]?.focus();
	}, y = ({ day: e }) => {
		m.value = e.key;
	}, b = ({ key: e, date: n }) => {
		let r = (n.getDay() - p.value + 7) % 7;
		switch (e) {
			case "ArrowLeft": return t(n, -1, "day");
			case "ArrowRight": return t(n, 1, "day");
			case "ArrowUp": return t(n, -1, "week");
			case "ArrowDown": return t(n, 1, "week");
			case "Home": return t(n, -r, "days");
			case "End": return t(n, 6 - r, "days");
			case "PageUp": return t(n, -1, d.value ? "week" : "month");
			case "PageDown": return t(n, 1, d.value ? "week" : "month");
			default: return;
		}
	}, x = {
		ArrowLeft: -1,
		ArrowRight: 1,
		Home: 1,
		End: -1
	};
	return {
		focusDay: v,
		onFocusDay: y,
		onKeydownDay: ({ day: r, $event: i }) => {
			let a = b({
				key: i.key,
				date: r.date
			});
			if (a) {
				i.preventDefault();
				for (let e = 0; e < 7 && !u(n(a, "YYYY-MM-DD")); e++) a = t(a, x[i.key] || 1, "day");
				v(n(a, e));
			}
		},
		setDayElement: g,
		tabbableKey: _
	};
}
//#endregion
export { s as default };
