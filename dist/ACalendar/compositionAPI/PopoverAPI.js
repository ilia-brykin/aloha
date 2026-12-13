import { getOccurrenceInfo as e } from "../utils/utils.js";
import { nextTick as t, ref as n, toRef as r, watch as i } from "vue";
//#region src/ACalendar/compositionAPI/PopoverAPI.js
function a(a, { eventsNormalized: o = n([]) }) {
	let s = r(a, "isEventPopover"), c = n(void 0), l = ({ event: t, $event: n }) => {
		s.value && (c.value = {
			event: t,
			occurrence: e(t),
			anchor: n.currentTarget
		});
	}, u = async ({ isFocusAnchor: e = !1 } = {}) => {
		let n = c.value?.anchor;
		c.value = void 0, e && n?.isConnected && (await t(), n.focus());
	};
	return i(o, () => {
		c.value && !o.value.some((e) => e.key === c.value.event.key) && u();
	}), {
		closePopover: u,
		openPopover: l,
		popover: c
	};
}
//#endregion
export { a as default };
