import { isReferenceHidden as e } from "../../utils/isReferenceHidden.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { autoUpdate as i, computePosition as a, flip as o, shift as s } from "@floating-ui/vue";
//#region src/ADropdown/compositionAPI/PopoverAPI.js
function c(c, { dropdownButtonRef: l = n(void 0), dropdownRef: u = n(void 0), onReferenceHidden: d = () => {} }) {
	let f = r(c, "floatingFlip"), p = r(c, "floatingShift"), m = r(c, "isCloseByButtonInvisibleInViewport"), h = r(c, "placement"), g = n(void 0), _ = t(() => {
		let e = [];
		return f.value?.use && e.push(o(f.value)), p.value?.use && e.push(s(p.value)), e;
	});
	return {
		destroyPopover: () => {
			g.value &&= (g.value(), void 0);
		},
		startPopper: () => {
			!g.value && l.value.$el && u.value && (g.value = i(l.value.$el, u.value, () => {
				l.value.$el && u.value && a(l.value.$el, u.value, {
					placement: h.value,
					middleware: _.value
				}).then(({ x: t, y: n }) => {
					m.value && e(l.value.$el, u.value) ? d() : Object.assign(u.value.style, {
						left: `${t}px`,
						top: `${n}px`
					});
				});
			}));
		}
	};
}
//#endregion
export { c as default };
