import { getOccurrenceInfo as e } from "../utils/utils.js";
import { addToDate as t, diffDates as n } from "../../utils/utilsDate.js";
import { preventNextClick as r } from "../utils/dom.js";
import { computed as i, onBeforeUnmount as a, ref as o, toRef as s } from "vue";
import { isFunction as c } from "lodash-es";
// src/ACalendar/compositionAPI/ResizeAPI.js
function l(l, { emit: u, isDayDisabled: d = () => !1, minuteEnd: f = i(() => 1440), minuteStart: p = i(() => 0), minutesCount: m = i(() => 1440), timeStepLocal: h = i(() => 30) }) {
	let g = s(l, "isResizable"), _ = null, v = o(void 0), y = (e) => c(g.value) ? !!g.value(e.item) : !!g.value, b = () => !!_, x = (e) => n(e, _.event.startDay, "minutes"), S = (e) => {
		let n = _.column.getBoundingClientRect(), r = n.height ? (e.clientY - n.top) / n.height : 0, i = h.value, a = _.event, o = Math.round((p.value + r * m.value) / i) * i, s = (e) => t(a.startDay, e, "minutes");
		return _.edge === "start" ? {
			start: s(Math.max(Math.min(o, x(a.end) - i), p.value)),
			end: a.end
		} : {
			start: a.start,
			end: s(Math.min(Math.max(o, x(a.start) + i), f.value))
		};
	}, C = (e) => {
		let r = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-calendar-day]");
		if (!r) return;
		let i = _.event, a = r.dataset.calendarDay;
		if (d(a)) return;
		if (_.edge === "start") {
			let e = a > i.endDay ? i.endDay : a;
			return {
				start: t(i.start, n(e, i.startDay, "days"), "days"),
				end: i.end,
				dayKey: e
			};
		}
		let o = a < i.startDay ? i.startDay : a;
		return {
			start: i.start,
			end: t(i.end, n(o, i.endDay, "days"), "days"),
			dayKey: o
		};
	}, w = (e) => {
		let t = _.mode === "time" ? S(e) : C(e);
		t && (v.value = {
			key: _.event.key,
			...t
		});
	}, T = () => {
		window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", D), window.removeEventListener("pointercancel", O);
	}, E = () => {
		T(), _ = null, v.value = void 0;
	};
	function D(t) {
		let n = _.event, i = v.value;
		i && (i.start.getTime() !== n.start.getTime() || i.end.getTime() !== n.end.getTime()) && u("event-resize", {
			event: n.item,
			start: i.start,
			end: i.end,
			occurrence: e(n),
			$event: t
		}), r(), E();
	}
	function O() {
		E();
	}
	return a(T), {
		getTimedItemWithPreview: (e) => {
			if (v.value?.key !== e.event.key) return e;
			let { start: t, end: r } = v.value, i = e.event.startDay, a = Math.max(n(t, i, "minutes"), p.value);
			return {
				...e,
				start: a,
				end: Math.max(a, Math.min(n(r, i, "minutes"), f.value)),
				event: {
					...e.event,
					start: t,
					end: r
				}
			};
		},
		isEventResizable: y,
		isResizing: b,
		resizePreview: v,
		startResize: ({ event: e, mode: t, edge: n, $event: r }) => {
			r.button > 0 || (r.preventDefault(), r.stopPropagation(), _ = {
				event: e,
				mode: t,
				edge: n,
				column: t === "time" ? r.currentTarget.closest(".a_calendar__time_column") : null
			}, v.value = {
				key: e.key,
				start: e.start,
				end: e.end
			}, window.addEventListener("pointermove", w), window.addEventListener("pointerup", D), window.addEventListener("pointercancel", O));
		}
	};
}
export { l as default };
