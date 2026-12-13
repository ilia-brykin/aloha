import { addToDate as e, diffDates as t } from "../../utils/utilsDate.js";
import { getOccurrenceInfo as n } from "../utils/utils.js";
import { getDayAtPoint as r, preventNextClick as i } from "../utils/dom.js";
import { computed as a, onBeforeUnmount as o, ref as s, toRef as c } from "vue";
import { isFunction as l } from "lodash-es";
//#region src/ACalendar/compositionAPI/DragAPI.js
var u = 4, d = 8, f = 400;
function p(p, { emit: m, getMinutesAtY: h = () => 0, isDayDisabled: g = () => !1, minuteStart: _ = a(() => 0), minutesCount: v = a(() => 1440) }) {
	let y = c(p, "isDraggable"), b = null, x = null, S = null, C = s(void 0), w = s(void 0), T = s(void 0), E = (e) => l(y.value) ? !!y.value(e.item) : !!y.value, D = (e) => e.end.getTime() - e.start.getTime(), O = (n) => {
		let r = t(n, x.grabDayKey, "days");
		return e(x.event.start, r, "days");
	}, k = ({ dayKey: t, element: n, clientY: r }) => {
		if (!x.isTimed) return O(t);
		let i = h({
			rect: n.getBoundingClientRect(),
			clientY: r - x.grabOffsetY,
			duration: Math.round(D(x.event) / 6e4)
		});
		return e(t, i, "minutes");
	}, A = ({ clientX: e, clientY: t }) => {
		let n = r({
			clientX: e,
			clientY: t
		});
		if (T.value = void 0, !n || g(n.dayKey)) S = null, w.value = void 0;
		else if (n.type === "time") {
			let e = k({
				...n,
				clientY: t
			});
			if (S = { start: e }, w.value = `time_${n.dayKey}`, x.isTimed) {
				let t = e.getHours() * 60 + e.getMinutes(), r = Math.max(15, Math.round(D(x.event) / 6e4));
				T.value = {
					dayKey: n.dayKey,
					start: e,
					end: new Date(e.getTime() + D(x.event)),
					style: {
						top: `${(t - _.value) / v.value * 100}%`,
						height: `${r / v.value * 100}%`
					}
				};
			}
		} else S = { start: O(n.dayKey) }, w.value = n.dayKey;
	}, j = ({ clientX: e, clientY: t }) => {
		let { event: n, dayKeys: r, isTimed: i, rect: a } = b;
		clearTimeout(b.timer), x = {
			event: n,
			grabDayKey: r[r.length > 1 && a.width ? Math.min(r.length - 1, Math.max(0, Math.floor((b.startX - a.left) / a.width * r.length))) : 0],
			grabOffsetY: b.startY - a.top,
			isTimed: i
		}, C.value = n.key, A({
			clientX: e,
			clientY: t
		});
	};
	function M(e) {
		if (x) {
			A(e);
			return;
		}
		let t = Math.hypot(e.clientX - b.startX, e.clientY - b.startY);
		b.pointerType === "mouse" ? t > u && j(e) : t > d ? R() : b.lastPoint = {
			clientX: e.clientX,
			clientY: e.clientY
		};
	}
	function N(e) {
		x && e.preventDefault();
	}
	function P(e) {
		e.preventDefault();
	}
	function F(e) {
		e.key === "Escape" && R();
	}
	function I(e) {
		if (x) {
			let t = x.event;
			S && S.start.getTime() !== t.start.getTime() && m("event-drop", {
				event: t.item,
				start: S.start,
				end: new Date(S.start.getTime() + D(t)),
				occurrence: n(t),
				$event: e
			}), i();
		}
		R();
	}
	function L() {
		window.removeEventListener("pointermove", M), window.removeEventListener("pointerup", I), window.removeEventListener("pointercancel", R), window.removeEventListener("touchmove", N), window.removeEventListener("contextmenu", P), window.removeEventListener("keydown", F);
	}
	function R() {
		clearTimeout(b?.timer), L(), b = null, x = null, S = null, C.value = void 0, w.value = void 0, T.value = void 0;
	}
	return o(R), {
		draggingKey: C,
		dropPreview: T,
		dropTargetKey: w,
		isEventDraggable: E,
		onPointerdownEvent: ({ event: e, dayKeys: t, isTimed: n = !1, $event: r }) => {
			!E(e) || r.button > 0 || (R(), b = {
				event: e,
				dayKeys: t,
				isTimed: n,
				pointerType: r.pointerType || "mouse",
				rect: r.currentTarget.getBoundingClientRect(),
				startX: r.clientX,
				startY: r.clientY
			}, window.addEventListener("pointermove", M), window.addEventListener("pointerup", I), window.addEventListener("pointercancel", R), window.addEventListener("touchmove", N, { passive: !1 }), window.addEventListener("keydown", F), b.pointerType !== "mouse" && (window.addEventListener("contextmenu", P), b.timer = setTimeout(() => j(b.lastPoint || {
				clientX: b.startX,
				clientY: b.startY
			}), f)));
		}
	};
}
//#endregion
export { p as default };
