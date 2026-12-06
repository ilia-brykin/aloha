import { addToDate as e, formatDate as t } from "../../utils/utilsDate.js";
import { getDayAtPoint as n, preventNextClick as r } from "../utils/dom.js";
import { computed as i, onBeforeUnmount as a, ref as o, toRef as s } from "vue";
//#region src/ACalendar/compositionAPI/SelectAPI.js
var c = 4;
function l(l, { emit: u, isDayDisabled: d = () => !1, minuteEnd: f = i(() => 1440), minuteStart: p = i(() => 0), minutesCount: m = i(() => 1440), timeStepLocal: h = i(() => 30) }) {
	let g = s(l, "isRangeSelectable"), _ = null, v = o(void 0), y = o(void 0), b = ({ rect: e, clientY: t }) => {
		let n = e.height ? (t - e.top) / e.height : 0, r = Math.floor((p.value + n * m.value) / h.value) * h.value;
		return Math.min(Math.max(r, p.value), f.value - h.value);
	}, x = (t) => {
		let n = b({
			rect: _.element.getBoundingClientRect(),
			clientY: t.clientY
		}), r = Math.min(_.anchorMinutes, n), i = Math.max(_.anchorMinutes, n) + h.value, a = (t) => e(_.dayKey, t, "minutes");
		v.value = {
			dayKey: _.dayKey,
			start: a(r),
			end: a(i),
			style: {
				top: `${(r - p.value) / m.value * 100}%`,
				height: `${(i - r) / m.value * 100}%`
			}
		};
	}, S = (e) => {
		let t = n(e);
		if (t?.type !== "day") return;
		let [r, i] = [_.dayKey, t.dayKey].sort();
		y.value = {
			start: r,
			end: i
		};
	}, C = ({ start: n, end: r }) => {
		for (let i = n; t(i, "YYYY-MM-DD") <= r; i = e(i, 1, "day")) if (d(t(i, "YYYY-MM-DD"))) return !0;
		return !1;
	};
	function w(e) {
		if (!_.isActive) {
			if (Math.hypot(e.clientX - _.startX, e.clientY - _.startY) <= c) return;
			_.isActive = !0;
		}
		_.type === "time" ? x(e) : S(e);
	}
	function T(e) {
		_?.isActive && (v.value ? (u("time-select", {
			date: v.value.dayKey,
			start: v.value.start,
			end: v.value.end,
			$event: e
		}), r()) : y.value && y.value.start !== y.value.end && !C(y.value) && (u("day-select", {
			start: y.value.start,
			end: y.value.end,
			$event: e
		}), r())), D();
	}
	function E(e) {
		e.key === "Escape" && D();
	}
	function D() {
		window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", T), window.removeEventListener("pointercancel", D), window.removeEventListener("keydown", E), _ = null, v.value = void 0, y.value = void 0;
	}
	let O = ({ type: e, day: t, $event: n }) => {
		!g.value || n.button > 0 || n.pointerType === "touch" || d(t.key) || (e !== "time" || n.target === n.currentTarget) && (D(), _ = {
			type: e,
			dayKey: t.key,
			element: n.currentTarget,
			startX: n.clientX,
			startY: n.clientY,
			isActive: !1
		}, e === "time" && (_.anchorMinutes = b({
			rect: n.currentTarget.getBoundingClientRect(),
			clientY: n.clientY
		})), window.addEventListener("pointermove", w), window.addEventListener("pointerup", T), window.addEventListener("pointercancel", D), window.addEventListener("keydown", E));
	};
	return a(D), {
		daySelection: y,
		isDayInSelection: (e) => !!y.value && e.key >= y.value.start && e.key <= y.value.end,
		onPointerdownDay: ({ day: e, $event: t }) => O({
			type: "day",
			day: e,
			$event: t
		}),
		onPointerdownTime: ({ day: e, $event: t }) => O({
			type: "time",
			day: e,
			$event: t
		}),
		timeSelection: v
	};
}
//#endregion
export { l as default };
