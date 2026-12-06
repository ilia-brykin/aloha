import { isReferenceHidden as e } from "../../../utils/isReferenceHidden.js";
import { onBeforeUnmount as t, onMounted as n, ref as r, toRef as i } from "vue";
import { autoUpdate as a, computePosition as o, flip as s, offset as c, shift as l } from "@floating-ui/vue";
//#region src/ACalendar/ACalendarPopover/compositionAPI/PositionAPI.js
function u(u, { onReferenceHidden: d = () => {} } = {}) {
	let f = i(u, "anchor"), p = r(void 0), m = r({
		left: "0px",
		top: "0px"
	}), h, g = async () => {
		if (!f.value?.isConnected || !p.value) return;
		let { x: t, y: n } = await o(f.value, p.value, {
			placement: "bottom-start",
			strategy: "absolute",
			middleware: [
				c(6),
				s(),
				l({ padding: 8 })
			]
		});
		e(f.value, p.value) ? d() : m.value = {
			left: `${t}px`,
			top: `${n}px`
		};
	};
	return n(() => {
		f.value && p.value && (typeof ResizeObserver > "u" ? g() : h = a(f.value, p.value, g));
	}), t(() => {
		h?.();
	}), {
		popoverRef: p,
		position: m
	};
}
//#endregion
export { u as default };
