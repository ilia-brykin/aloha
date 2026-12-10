import { getOccurrenceInfo as e, toDayKey as t } from "../utils/utils.js";
import { getTranslatedText as n } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { addToDate as r, diffDates as i } from "../../utils/utilsDate.js";
import { computed as a, nextTick as o, onUpdated as s, ref as c, toRef as l, watch as u } from "vue";
// src/ACalendar/compositionAPI/KeyboardEventAPI.js
var d = [
	"ArrowLeft",
	"ArrowRight",
	"ArrowUp",
	"ArrowDown"
], f = (e) => String(e).replace(/["\\]/g, "\\$&");
function p(p, { emit: m, getPopoverTimeText: h = () => "", goToDate: g = () => {}, isDayDisabled: _ = () => !1, isEventDraggable: v = () => !1, isEventResizable: y = () => !1, range: b = a(() => ({})), timeStepLocal: x = a(() => 30) }) {
	let S = l(p, "events"), C = l(p, "id"), w = c(""), T = null, E = ({ event: e, isTimed: t, key: n }) => {
		let i = n === "ArrowLeft" || n === "ArrowUp" ? -1 : 1, [a, o] = n === "ArrowLeft" || n === "ArrowRight" ? [1, "days"] : t ? [x.value, "minutes"] : [7, "days"];
		return {
			start: r(e.start, i * a, o),
			end: r(e.end, i * a, o)
		};
	}, D = ({ event: e, isTimed: n, key: a }) => {
		let o = a === "ArrowLeft" || a === "ArrowUp" ? -1 : 1;
		if (n === (a === "ArrowLeft" || a === "ArrowRight")) return;
		let s = n ? r(e.end, o * x.value, "minutes") : r(e.end, o, "days");
		if (!(n ? i(s, e.start, "minutes") < x.value : t(s) < e.startDay)) return {
			start: e.start,
			end: s
		};
	}, O = ({ event: r, isTimed: i = !1, $event: a }) => {
		if (!a.altKey || d.indexOf(a.key) === -1) return;
		let o = a.shiftKey;
		if (o ? !y(r) : !v(r)) return;
		a.preventDefault();
		let s = o ? D({
			event: r,
			isTimed: i,
			key: a.key
		}) : E({
			event: r,
			isTimed: i,
			key: a.key
		});
		if (!s || _(t(s.start)) || _(t(s.end))) return;
		m(o ? "event-resize" : "event-drop", {
			event: r.item,
			start: s.start,
			end: s.end,
			occurrence: e(r),
			$event: a
		});
		let c = t(s.start);
		w.value = n({
			placeholder: o ? "_A_CALENDAR_KEYBOARD_RESIZED_{{label}}_{{time}}_" : "_A_CALENDAR_KEYBOARD_MOVED_{{label}}_{{time}}_",
			extra: {
				label: r.label,
				time: h({
					...r,
					...s,
					startDay: c,
					endDay: t(s.end)
				})
			}
		}), T = {
			key: r.isRecurring ? `${r.baseKey}__${c}` : r.key,
			baseKey: r.baseKey
		}, (c < b.value.start || c > b.value.end) && g(c);
	}, k = !1;
	return u(S, () => {
		k = !0;
	}), s(async () => {
		if (!T || !k) return;
		k = !1;
		let e = T;
		await o();
		let t = document.getElementById(C.value), n = t?.querySelector(`[data-calendar-event-key="${f(e.key)}"]`) || t?.querySelector(`[data-calendar-event-base="${f(e.baseKey)}"]`);
		n && (n.focus(), T = null);
	}), {
		liveText: w,
		onKeydownEvent: O
	};
}
export { p as default };
