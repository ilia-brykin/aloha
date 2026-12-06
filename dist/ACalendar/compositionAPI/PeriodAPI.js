import e from "../../ATranslation/compositionAPI/ATranslationAPI.js";
import { CALENDAR_DAY_FORMAT as t } from "../const/index.js";
import { addToDate as n, formatDate as r, toDate as i } from "../../utils/utilsDate.js";
import { getWeekDays as a, getWeeks as o, toDayKey as s } from "../utils/utils.js";
import { computed as c, ref as l, toRef as u, watch as d } from "vue";
//#region src/ACalendar/compositionAPI/PeriodAPI.js
function f(f, { emit: p }) {
	let m = u(f, "firstDayOfWeek"), h = u(f, "modelValue"), g = u(f, "view"), _ = u(f, "workWeekDays"), { language: v } = e(), y = c(() => f.locale || v.value), b = c(() => s(h.value)), x = l(g.value);
	d(g, () => {
		x.value = g.value;
	});
	let S = c(() => [
		"week",
		"workweek",
		"day"
	].indexOf(x.value) !== -1), C = c(() => x.value === "agenda"), w = l(b.value || r(/* @__PURE__ */ new Date(), "YYYY-MM-DD")), T = (e) => {
		let t = s(e);
		t && (w.value = t);
	}, E = c(() => x.value === "workweek" ? "week" : x.value === "agenda" ? "month" : x.value), D = () => {
		w.value = r(n(w.value, -1, E.value), t);
	}, O = () => {
		w.value = r(n(w.value, 1, E.value), t);
	}, k = () => {
		T(/* @__PURE__ */ new Date());
	};
	d(h, T);
	let A = c(() => o({
		month: w.value,
		firstDayOfWeek: m.value
	})), j = c(() => a({
		date: w.value,
		firstDayOfWeek: m.value
	})), M = (e) => x.value !== "workweek" || _.value.indexOf(i(e).getDay()) !== -1, N = c(() => {
		if (x.value === "day") return j.value.filter((e) => e.key === w.value);
		if (x.value === "workweek") {
			let e = j.value.filter((e) => M(e.key));
			return e.length ? e : j.value;
		}
		return j.value;
	}), P = c(() => A.value.flat().filter((e) => e.isCurrentMonth)), F = c(() => S.value ? N.value.map((e) => e.key) : P.value.map((e) => e.key)), I = (e) => {
		if (e !== x.value) {
			if (e !== "month" && e !== "agenda") {
				let e = F.value;
				w.value = [b.value, r(/* @__PURE__ */ new Date(), "YYYY-MM-DD")].find((t) => e.indexOf(t) !== -1) || e[0];
			}
			x.value = e, p("update:view", e);
		}
	}, L = c(() => {
		if (x.value === "day") return new Intl.DateTimeFormat(y.value || void 0, {
			weekday: "long",
			day: "numeric",
			month: "long",
			year: "numeric"
		}).format(N.value[0].date);
		if (x.value === "week" || x.value === "workweek") {
			let e = N.value;
			return new Intl.DateTimeFormat(y.value || void 0, {
				day: "numeric",
				month: "long",
				year: "numeric"
			}).formatRange(e[0].date, e[e.length - 1].date);
		}
		return new Intl.DateTimeFormat(y.value || void 0, {
			month: "long",
			year: "numeric"
		}).format(i(w.value));
	}), R = c(() => {
		let e = new Intl.DateTimeFormat(y.value || void 0, { weekday: "short" }), t = new Intl.DateTimeFormat(y.value || void 0, { weekday: "long" });
		return j.value.map((n) => ({
			short: e.format(n.date),
			long: t.format(n.date),
			isWeekend: n.isWeekend
		}));
	}), z = c(() => {
		let e = new Intl.DateTimeFormat(y.value || void 0, { weekday: x.value === "day" ? "long" : "short" });
		return N.value.map((t) => e.format(t.date));
	}), B = c(() => {
		let e = A.value.flat();
		S.value ? e = N.value : C.value && (e = P.value);
		let t = e;
		return {
			start: t[0].key,
			end: t[t.length - 1].key,
			month: w.value.slice(0, 7),
			view: x.value
		};
	});
	return d(() => `${B.value.start}_${B.value.end}`, () => {
		p("range-change", B.value);
	}, { immediate: !0 }), {
		agendaDays: P,
		changeView: I,
		focusableDayKeys: F,
		goToDate: T,
		goToNext: O,
		goToPrevious: D,
		goToToday: k,
		isAgendaView: C,
		isDayVisible: M,
		isTimeGridView: S,
		modelValueKey: b,
		range: B,
		title: L,
		viewLocal: x,
		timeGridDays: N,
		timeGridWeekdays: z,
		weekdays: R,
		weeks: A
	};
}
//#endregion
export { f as default };
