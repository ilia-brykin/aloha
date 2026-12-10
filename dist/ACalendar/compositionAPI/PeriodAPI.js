import { getWeekDays as e, getWeeks as t, toDayKey as n } from "../utils/utils.js";
import r from "../../ATranslation/compositionAPI/ATranslationAPI.js";
import { CALENDAR_DAY_FORMAT as i } from "../const/index.js";
import { addToDate as a, formatDate as o, toDate as s } from "../../utils/utilsDate.js";
import { computed as c, ref as l, toRef as u, watch as d } from "vue";
// src/ACalendar/compositionAPI/PeriodAPI.js
function f(f, { emit: p }) {
	let m = u(f, "firstDayOfWeek"), h = u(f, "modelValue"), g = u(f, "view"), _ = u(f, "workWeekDays"), { language: v } = r(), y = c(() => f.locale || v.value), b = c(() => n(h.value)), x = l(g.value);
	d(g, () => {
		x.value = g.value;
	});
	let S = c(() => [
		"week",
		"workweek",
		"day"
	].indexOf(x.value) !== -1), C = c(() => x.value === "agenda"), w = l(b.value || o(/* @__PURE__ */ new Date(), "YYYY-MM-DD")), T = (e) => {
		let t = n(e);
		t && (w.value = t);
	}, E = c(() => x.value === "workweek" ? "week" : x.value === "agenda" ? "month" : x.value), D = () => {
		w.value = o(a(w.value, -1, E.value), i);
	}, O = () => {
		w.value = o(a(w.value, 1, E.value), i);
	}, k = () => {
		T(/* @__PURE__ */ new Date());
	};
	d(h, T);
	let A = c(() => t({
		month: w.value,
		firstDayOfWeek: m.value
	})), j = c(() => e({
		date: w.value,
		firstDayOfWeek: m.value
	})), M = (e) => x.value !== "workweek" || _.value.indexOf(s(e).getDay()) !== -1, N = c(() => {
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
				w.value = [b.value, o(/* @__PURE__ */ new Date(), "YYYY-MM-DD")].find((t) => e.indexOf(t) !== -1) || e[0];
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
		}).format(s(w.value));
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
export { f as default };
