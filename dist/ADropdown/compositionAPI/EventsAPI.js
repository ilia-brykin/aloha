import { computed as e, ref as t, toRef as n } from "vue";
import { forEach as r } from "lodash-es";
//#region src/ADropdown/compositionAPI/EventsAPI.js
function i(i, { onToggle: a = () => {}, onKeydown: o = () => {}, onOpen: s = () => {}, onClose: c = () => {}, timerCloseHover: l = t(void 0), triggerOpen: u = t(void 0) }) {
	let d = n(i, "readonly"), f = n(i, "triggers"), p = e(() => {
		let e = {};
		return r(f.value, (t) => {
			e[t] = !0;
		}), e;
	}), m = e(() => {
		let e = {};
		return d.value || (p.value.click && (e.onClick = a, e.onKeydown = o), p.value.focus && (e.onFocus = () => s({ trigger: "focus" })), p.value.hover && (e.onMouseenter = () => s({ trigger: "hover" }), e.onMouseleave = () => c({ trigger: "hover" }))), e;
	}), h = () => {
		u.value === "hover" && clearTimeout(l.value);
	}, g = () => {
		c({ trigger: "hover" });
	};
	return {
		eventsLocal: m,
		eventsMenu: e(() => {
			let e = {};
			return p.value.hover && (e.onMouseenter = h, e.onMouseleave = g), e;
		})
	};
}
//#endregion
export { i as default };
