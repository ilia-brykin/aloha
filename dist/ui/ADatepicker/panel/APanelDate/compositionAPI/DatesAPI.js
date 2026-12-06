import { computed as e, toRef as t } from "vue";
//#region src/ui/ADatepicker/panel/APanelDate/compositionAPI/DatesAPI.js
function n(n) {
	let r = t(n, "calendarMonth"), i = t(n, "calendarYear"), a = t(n, "firstDayOfWeek"), o = t(n, "value"), s = e(() => {
		let e = [], t = new Date(i.value, r.value);
		t.setDate(0);
		let n = (t.getDay() + 7 - a.value) % 7 + 1, o = t.getDate() - (n - 1);
		for (let t = 0; t < n; t++) e.push({
			year: i.value,
			month: r.value - 1,
			day: o + t
		});
		t.setMonth(t.getMonth() + 2, 0);
		let s = t.getDate();
		for (let t = 0; t < s; t++) e.push({
			year: i.value,
			month: r.value,
			day: 1 + t
		});
		t.setMonth(t.getMonth() + 1, 1);
		let c = 42 - (n + s);
		for (let t = 0; t < c; t++) e.push({
			year: i.value,
			month: r.value + 1,
			day: 1 + t
		});
		return e;
	}), c = e(() => o.value ? new Date(o.value).getDate() : "");
	return {
		dates: s,
		dayFromValue: c,
		dayFromValueOrToday: e(() => c.value || (/* @__PURE__ */ new Date()).getDate())
	};
}
//#endregion
export { n as default };
