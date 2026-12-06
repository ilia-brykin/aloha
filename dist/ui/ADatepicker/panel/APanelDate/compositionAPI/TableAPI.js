import { formatDate as e } from "../../../utils/index.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/ADatepicker/panel/APanelDate/compositionAPI/TableAPI.js
function r(r, { dates: i = t(() => []) }) {
	let a = n(r, "calendarMonth"), o = n(r, "currentLanguage"), s = n(r, "disabledDate"), c = n(r, "locale"), l = n(r, "dateFormat"), u = n(r, "endAt"), d = n(r, "firstDayOfWeek"), f = n(r, "id"), p = n(r, "startAt"), m = n(r, "value"), h = t(() => {
		let e = o.value.days, t = parseInt(d.value, 10);
		return e.concat(e).slice(t, t + 7);
	}), g = ({ year: e, month: t, day: n }) => new Date(e, t, n).getTime(), _ = ({ year: e, month: t, day: n }) => g({
		year: e,
		month: t,
		day: n
	}) === (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0), v = ({ cellTime: e, isToday: t, month: n }) => {
		let r = [], i = m.value && new Date(m.value).setHours(0, 0, 0, 0), o = p.value && new Date(p.value).setHours(0, 0, 0, 0), c = u.value && new Date(u.value).setHours(0, 0, 0, 0);
		return n < a.value ? r.push("last-month") : n > a.value ? r.push("next-month") : r.push("cur-month"), t && r.push("today"), s.value(e) && r.push("disabled"), i && (e === i ? r.push("actived") : (o && e <= i || c && e >= i) && r.push("inrange")), r.join(" ");
	}, y = ({ month: e, day: t }) => {
		let n = `${f.value}_${t}`;
		return e < a.value ? n += "_last_month" : e > a.value && (n += "_next_month"), n;
	}, b = ({ year: t, month: n, day: r }) => e(new Date(t, n, r), l.value, c.value);
	return {
		ths: h,
		trsWithTds: t(() => {
			let e = [];
			for (let t = 0; t < 6; t++) {
				let n = [];
				i.value.slice(7 * t, 7 * t + 7).forEach((e) => {
					let t = _(e), r = g(e), i = s.value(r);
					n.push({
						class: v({
							cellTime: r,
							isToday: t,
							month: e.month
						}),
						id: y({
							month: e.month,
							day: e.day
						}),
						year: e.year,
						month: e.month,
						fullDate: b(e),
						date: e,
						label: e.day,
						isToday: t,
						isDisabled: i,
						isCurrentMonth: e.month === a.value
					});
				}), e.push(n);
			}
			return e;
		})
	};
}
//#endregion
export { r as default };
