import { getMinutesOfDay as e, getTimedLayout as t, getWeekSegments as n } from "../utils/utils.js";
import { addToDate as r } from "../../utils/utilsDate.js";
import { computed as i, nextTick as a, onBeforeUnmount as o, onMounted as s, ref as c, toRef as l, watch as u } from "vue";
// src/ACalendar/compositionAPI/WeekViewAPI.js
function d(d, { emit: f, eventsNormalized: p = i(() => []), isDayDisabled: m = () => !1, isTimeGridView: h = i(() => !1), timeGridDays: g = i(() => []) }) {
	let _ = l(d, "hourEnd"), v = l(d, "maxEventsPerDay"), y = l(d, "workingHours"), b = l(d, "workWeekDays"), x = l(d, "hourStart"), S = l(d, "scrollToHour"), C = l(d, "timeStep"), w = i(() => x.value * 60), T = i(() => Math.max(_.value, x.value + 1) * 60), E = i(() => T.value - w.value), D = i(() => {
		let e = [];
		for (let t = x.value; t < T.value / 60; t++) e.push(t);
		return e;
	}), O = (e) => e.isAllDay || e.startDay !== e.endDay, k = i(() => {
		let e = g.value, { segments: r, countsByDay: i } = n({
			week: e,
			events: p.value.filter(O)
		}), a = p.value.filter((e) => !O(e)), o = v.value > 0 ? r.filter((e) => e.lane < v.value) : r, s = e.map(() => 0);
		return o.forEach((e) => {
			for (let t = e.start; t < e.start + e.span; t++) s[t]++;
		}), {
			allDaySegments: o,
			allDayLanesCount: Math.max(1, o.reduce((e, t) => Math.max(e, t.lane + 1), 0)),
			days: e.map((e, n) => {
				let r = a.filter((t) => t.startDay === e.key);
				return {
					...e,
					allDayHiddenCount: i[n] - s[n],
					eventsCount: i[n] + r.length,
					timed: t({
						events: r,
						minuteStart: w.value,
						minuteEnd: T.value
					})
				};
			})
		};
	}), A = (e) => `${e / E.value * 100}%`, j = (e) => ({
		top: A(e.start - w.value),
		height: A(e.end - e.start),
		insetInlineStart: `${e.column / e.columns * 100}%`,
		width: `${100 / e.columns}%`
	}), M = i(() => Math.max(1, C.value)), N = ({ rect: e, clientY: t, duration: n = M.value }) => {
		let r = e.height ? (t - e.top) / e.height : 0, i = M.value, a = Math.floor((w.value + r * E.value) / i) * i;
		return Math.min(Math.max(a, w.value), Math.max(w.value, T.value - n));
	}, P = (e) => {
		if (!y.value) return;
		if (b.value.indexOf(e.date.getDay()) === -1) return {
			"--a_calendar_working_start": "100%",
			"--a_calendar_working_end": "100%"
		};
		let t = (e) => Math.min(Math.max(e, w.value), T.value);
		return {
			"--a_calendar_working_start": A(t((y.value.start ?? 0) * 60) - w.value),
			"--a_calendar_working_end": A(t((y.value.end ?? 24) * 60) - w.value)
		};
	}, F = ({ day: e, $event: t }) => {
		if (m(e.key)) return;
		let n = N({
			rect: t.currentTarget.getBoundingClientRect(),
			clientY: t.clientY
		}), i = r(e.key, n, "minutes"), a = M.value;
		f("time-click", {
			date: e.key,
			start: i,
			end: r(i, a, "minutes"),
			$event: t
		});
	}, I = c(/* @__PURE__ */ new Date()), L;
	s(() => {
		L = setInterval(() => {
			I.value = /* @__PURE__ */ new Date();
		}, 6e4);
	}), o(() => {
		clearInterval(L);
	});
	let R = i(() => {
		let t = e(I.value);
		if (!(t < w.value || t > T.value)) return { top: A(t - w.value) };
	}), z, B = (e) => {
		z = e;
	}, V = async () => {
		if (await a(), !z) return;
		let e = z.firstElementChild?.offsetHeight || 0;
		z.scrollTop = (S.value - x.value) / D.value.length * e;
	};
	return s(() => {
		h.value && V();
	}), u(h, () => {
		h.value && V();
	}), {
		getMinutesAtY: N,
		getTimedStyle: j,
		getWorkingHoursStyle: P,
		hours: D,
		minuteStart: w,
		minuteEnd: T,
		minutesCount: E,
		timeStepLocal: M,
		nowStyle: R,
		onClickTime: F,
		setTimeScrollElement: B,
		weekView: k
	};
}
export { d as default };
