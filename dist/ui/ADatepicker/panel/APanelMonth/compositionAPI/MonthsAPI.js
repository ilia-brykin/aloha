import { computed as e, toRef as t } from "vue";
import { isFunction as n } from "lodash-es";
//#region src/ui/ADatepicker/panel/APanelMonth/compositionAPI/MonthsAPI.js
function r(r) {
	let i = t(r, "calendarYear"), a = t(r, "currentLanguage"), o = t(r, "disabledMonth"), s = t(r, "id"), c = t(r, "value"), l = e(() => c.value && new Date(c.value).getFullYear()), u = e(() => c.value && new Date(c.value).getMonth()), d = (e) => !!(n(o.value) && o.value(e)), f = (e) => `${s.value}_month_${e}`;
	return {
		getIdForMonth: f,
		isDisabled: d,
		months: e(() => {
			let e = [];
			return a.value.months.forEach((t, n) => {
				e.push({
					isActive: l.value === i.value && u.value === n,
					isDisabled: d(n),
					label: t,
					id: f(n)
				});
			}), e;
		})
	};
}
//#endregion
export { r as default };
