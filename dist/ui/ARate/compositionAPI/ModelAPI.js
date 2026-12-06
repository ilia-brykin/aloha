import { computed as e, ref as t, toRef as n } from "vue";
import { isNil as r, toNumber as i } from "lodash-es";
//#region src/ui/ARate/compositionAPI/ModelAPI.js
function a(a, { allowHalfLocal: o = e(() => !1), changeModel: s = () => {}, maxLocal: c = e(() => 5) }) {
	let l = n(a, "clearable"), u = n(a, "disabled"), d = n(a, "modelUndefined"), f = n(a, "modelValue"), p = t(void 0), m = e(() => o.value ? .5 : 1), h = e(() => {
		if (r(f.value) || f.value === "") return 0;
		let e = i(f.value);
		return Number.isNaN(e) ? 0 : Math.min(Math.max(e, 0), c.value);
	}), g = e(() => !r(p.value)), _ = e(() => g.value ? p.value : h.value), v = e(() => l.value ? 0 : m.value), y = ({ value: e, triggerDetails: t }) => {
		if (u.value) return;
		if (e === 0) {
			if (h.value === 0) return;
			s({
				model: d.value,
				triggerDetails: t || "clear"
			});
			return;
		}
		let n = Math.min(Math.max(e, v.value), c.value);
		n !== h.value && s({
			model: n,
			triggerDetails: t
		});
	};
	return {
		clear: () => {
			l.value && y({
				value: 0,
				triggerDetails: "clear"
			});
		},
		hoverValue: p,
		isHovering: g,
		setValue: y,
		step: m,
		valueDisplayed: _,
		valueLocal: h,
		valueMin: v
	};
}
//#endregion
export { a as default };
