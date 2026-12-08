import { startFloatingPosition as e } from "../../../compositionAPI/AFloatingAPI.js";
import { onBeforeUnmount as t, onMounted as n, ref as r, toRef as i } from "vue";
//#region src/ACalendar/ACalendarPopover/compositionAPI/PositionAPI.js
function a(a, { onReferenceHidden: o = () => {} } = {}) {
	let s = i(a, "anchor"), c = r(void 0), l = r({
		left: "0px",
		top: "0px"
	}), u;
	return n(() => {
		u = e({
			getFloating: () => c.value,
			getOptions: () => ({
				floatingFlip: { use: !0 },
				floatingOffset: 6,
				floatingShift: {
					use: !0,
					padding: 8
				},
				placement: "bottom-start"
			}),
			getReference: () => s.value?.isConnected ? s.value : void 0,
			isCloseByReferenceHidden: () => !0,
			onPositioned: ({ x: e, y: t }) => {
				l.value = {
					left: `${e}px`,
					top: `${t}px`
				};
			},
			onReferenceHidden: () => o()
		});
	}), t(() => {
		u?.();
	}), {
		popoverRef: c,
		position: l
	};
}
//#endregion
export { a as default };
