import { getTranslatedText as e } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { addToDate as t, diffDates as n } from "../../utils/utilsDate.js";
import { getOccurrenceInfo as r, toDayKey as i } from "../utils/utils.js";
import { computed as a, nextTick as o, onUpdated as s, ref as c, toRef as l, watch as u } from "vue";
//#region src/ACalendar/compositionAPI/KeyboardEventAPI.js
var d = [
	"ArrowLeft",
	"ArrowRight",
	"ArrowUp",
	"ArrowDown"
], f = (e) => String(e).replace(/["\\]/g, "\\$&");
function p(p, { emit: m, getPopoverTimeText: h = () => "", goToDate: g = () => {}, isDayDisabled: _ = () => !1, isEventDraggable: v = () => !1, isEventResizable: y = () => !1, range: b = a(() => ({})), timeStepLocal: x = a(() => 30) }) {
	let S = l(p, "events"), C = l(p, "id"), w = c(""), T = null, E = ({ event: e, isTimed: n, key: r }) => {
		let i = r === "ArrowLeft" || r === "ArrowUp" ? -1 : 1, [a, o] = r === "ArrowLeft" || r === "ArrowRight" ? [1, "days"] : n ? [x.value, "minutes"] : [7, "days"];
		return {
			start: t(e.start, i * a, o),
			end: t(e.end, i * a, o)
		};
	}, D = ({ event: e, isTimed: r, key: a }) => {
		let o = a === "ArrowLeft" || a === "ArrowUp" ? -1 : 1;
		if (r === (a === "ArrowLeft" || a === "ArrowRight")) return;
		let s = r ? t(e.end, o * x.value, "minutes") : t(e.end, o, "days");
		if (!(r ? n(s, e.start, "minutes") < x.value : i(s) < e.startDay)) return {
			start: e.start,
			end: s
		};
	}, O = ({ event: t, isTimed: n = !1, $event: a }) => {
		if (!a.altKey || d.indexOf(a.key) === -1) return;
		let o = a.shiftKey;
		if (o ? !y(t) : !v(t)) return;
		a.preventDefault();
		let s = o ? D({
			event: t,
			isTimed: n,
			key: a.key
		}) : E({
			event: t,
			isTimed: n,
			key: a.key
		});
		if (!s || _(i(s.start)) || _(i(s.end))) return;
		m(o ? "event-resize" : "event-drop", {
			event: t.item,
			start: s.start,
			end: s.end,
			occurrence: r(t),
			$event: a
		});
		let c = i(s.start);
		w.value = e({
			placeholder: o ? "_A_CALENDAR_KEYBOARD_RESIZED_{{label}}_{{time}}_" : "_A_CALENDAR_KEYBOARD_MOVED_{{label}}_{{time}}_",
			extra: {
				label: t.label,
				time: h({
					...t,
					...s,
					startDay: c,
					endDay: i(s.end)
				})
			}
		}), T = {
			key: t.isRecurring ? `${t.baseKey}__${c}` : t.key,
			baseKey: t.baseKey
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
//#endregion
export { p as default };
