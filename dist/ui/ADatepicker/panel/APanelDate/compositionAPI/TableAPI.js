import { formatDate as e } from "../../../utils/index.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/ADatepicker/panel/APanelDate/compositionAPI/TableAPI.js
function r(r, { dates: i = t(() => []) }) {
	let a = n(r, "calendarMonth"), o = n(r, "currentLanguage"), s = n(r, "disabledDate"), c = n(r, "locale"), l = n(r, "dateFormat"), u = n(r, "endAt"), d = n(r, "firstDayOfWeek"), f = n(r, "id"), p = n(r, "range"), m = n(r, "rangeHover"), h = n(r, "startAt"), g = n(r, "value"), _ = t(() => {
		let e = o.value.days, t = parseInt(d.value, 10);
		return e.concat(e).slice(t, t + 7);
	}), v = ({ year: e, month: t, day: n }) => new Date(e, t, n).getTime(), y = ({ year: e, month: t, day: n }) => v({
		year: e,
		month: t,
		day: n
	}) === (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0), b = (e) => e ? new Date(e).setHours(0, 0, 0, 0) : void 0, x = (e) => {
		let t = b(p.value[0]), n = b(p.value[1]);
		if (e === t || e === n) return "actived";
		let r = n || t && m.value;
		if (t && r && e >= Math.min(t, r) && e <= Math.max(t, r)) return "inrange";
	}, S = ({ cellTime: e, isToday: t, month: n }) => {
		let r = [], i = g.value && new Date(g.value).setHours(0, 0, 0, 0), o = h.value && new Date(h.value).setHours(0, 0, 0, 0), c = u.value && new Date(u.value).setHours(0, 0, 0, 0);
		if (n < a.value ? r.push("last-month") : n > a.value ? r.push("next-month") : r.push("cur-month"), t && r.push("today"), s.value(e) && r.push("disabled"), p.value) {
			let t = n === a.value ? x(e) : void 0;
			t && r.push(t);
		} else i && (e === i ? r.push("actived") : (o && e <= i || c && e >= i) && r.push("inrange"));
		return r.join(" ");
	}, C = ({ month: e, day: t }) => {
		let n = `${f.value}_${t}`;
		return e < a.value ? n += "_last_month" : e > a.value && (n += "_next_month"), n;
	}, w = ({ year: t, month: n, day: r }) => e(new Date(t, n, r), l.value, c.value);
	return {
		ths: _,
		trsWithTds: t(() => {
			let e = [];
			for (let t = 0; t < 6; t++) {
				let n = [];
				i.value.slice(7 * t, 7 * t + 7).forEach((e) => {
					let t = y(e), r = v(e), i = s.value(r);
					n.push({
						class: S({
							cellTime: r,
							isToday: t,
							month: e.month
						}),
						id: C({
							month: e.month,
							day: e.day
						}),
						year: e.year,
						month: e.month,
						time: r,
						fullDate: w(e),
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
