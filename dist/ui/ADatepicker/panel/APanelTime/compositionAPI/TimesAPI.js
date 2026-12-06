import { computed as e, toRef as t } from "vue";
import { isFunction as n, range as r } from "lodash-es";
//#region src/ui/ADatepicker/panel/APanelTime/compositionAPI/TimesAPI.js
function i(i) {
	let a = t(i, "currentLanguage"), o = t(i, "disabledTime"), s = t(i, "id"), c = t(i, "minuteStep"), l = t(i, "timePrecision"), u = t(i, "value"), d = e(() => n(o.value)), f = (e) => ("00" + e).slice(String(e).length), p = e(() => u.value ? new Date(u.value) : (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0)), m = ({ columnIndex: e, rowIndex: t }) => `${s.value}_time_${e}_${t}`, h = e(() => r(24)), g = e(() => u.value ? new Date(u.value).getHours() : 0), _ = e(() => l.value ? l.value : c.value === 0 ? "second" : "minute"), v = e(() => c.value || 1), y = e(() => parseInt(60 / v.value)), b = e(() => _.value === "hour" ? [] : r(0, y.value * v.value, v.value)), x = e(() => u.value ? new Date(u.value).getMinutes() : 0), S = e(() => _.value === "second" ? r(0, 60) : []), C = (e) => {
		let t = new Date(e);
		return _.value === "hour" ? t.setMinutes(0, 0, 0) : _.value === "minute" && t.setSeconds(0, 0), t;
	}, w = e(() => u.value ? new Date(u.value).getSeconds() : 0), T = ({ times: e, timeFunctionName: t, currentTime: n, ariaLabel: r, columnIndex: i }) => {
		let a = [];
		return e.forEach((e, s) => {
			let c = new Date(p.value);
			c[t](e);
			let l = C(c).getTime(), u = e === n, h = d.value && o.value(l), g = f(e);
			a.push({
				label: g,
				time: l,
				isActive: u,
				isDisabled: h,
				ariaLabel: `${r}: ${g}`,
				id: m({
					columnIndex: i,
					rowIndex: s
				})
			});
		}), a;
	};
	return {
		getCurrentId: m,
		timesFiltered: e(() => {
			let e = [], t = 0, n = T({
				times: h.value,
				timeFunctionName: "setHours",
				currentTime: g.value,
				ariaLabel: a.value.hours,
				columnIndex: t
			});
			n.length && (e.push(n), t++);
			let r = T({
				times: b.value,
				timeFunctionName: "setMinutes",
				currentTime: x.value,
				ariaLabel: a.value.minutes,
				columnIndex: t
			});
			r.length && (e.push(r), t++);
			let i = T({
				times: S.value,
				timeFunctionName: "setSeconds",
				currentTime: w.value,
				ariaLabel: a.value.seconds,
				columnIndex: t
			});
			return i.length && e.push(i), e;
		})
	};
}
//#endregion
export { i as default };
