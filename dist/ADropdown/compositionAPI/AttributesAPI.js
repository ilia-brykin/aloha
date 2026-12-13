import e from "../../compositionAPI/ARemPxAPI.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { assign as i, cloneDeep as a } from "lodash-es";
//#region src/ADropdown/compositionAPI/AttributesAPI.js
function o(o, { eventsMenu: s = t(() => ({})), isMenu: c = t(() => !1), statusExpanded: l = n(!1), wasOpened: u = n(!1) }) {
	let d = r(o, "buttonAttributes"), f = r(o, "buttonTag"), p = r(o, "disabled"), m = r(o, "dropdownAttributes"), h = r(o, "dropdownClass"), g = r(o, "id"), _ = r(o, "menuWidth"), v = r(o, "persist"), y = r(o, "readonly"), b = r(o, "useRem"), { scalePxWithRem: x } = e(), S = t(() => d.value.id || g.value), C = t(() => l.value || v.value && u.value), w = t(() => `${S.value}_menu`), T = t(() => y.value ? "span" : f.value), E = t(() => {
		let e = a(d.value);
		return y.value || (c.value && (e["aria-haspopup"] = "menu"), e["aria-expanded"] = l.value ? "true" : "false", C.value && (e["aria-controls"] = w.value), f.value === "button" && (e.type = e.type || "button")), e;
	});
	return {
		idLocal: S,
		buttonAttributesDisabled: t(() => {
			let e = {};
			return p.value && (f.value === "button" ? e.disabled = !0 : f.value === "a" && (e["aria-disabled"] = "true")), e;
		}),
		buttonAttributesLocal: E,
		buttonTagLocal: T,
		dropdownAttributesLocal: t(() => {
			let e = a(m.value);
			return e.class = [
				"a_dropdown__menu",
				h.value,
				{ a_dropdown__menu_show: l.value }
			], _.value && (e.style = b.value ? `width: ${x(_.value)}px` : `width: ${_.value}px`), i({}, e, s.value);
		}),
		isMenuRendered: C,
		menuId: w
	};
}
//#endregion
export { o as default };
