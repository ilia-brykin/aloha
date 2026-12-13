import { computed as e, toRef as t } from "vue";
import { isNil as n } from "lodash-es";
//#region src/ui/ARate/compositionAPI/DeprecatedAPI.js
var r = {
	big: "large",
	medium: void 0
};
function i(i) {
	let a = t(i, "allowHalf"), o = t(i, "color"), s = t(i, "colors"), c = t(i, "halfIcon"), l = t(i, "icon"), u = t(i, "iconFill"), d = t(i, "icons"), f = t(i, "max"), p = t(i, "rating"), m = t(i, "size"), h = t(i, "voidIcon"), g = e(() => n(p.value) ? f.value : p.value), _ = e(() => n(c.value) ? a.value : c.value), v = e(() => n(s.value) ? o.value : s.value), y = e(() => n(d.value) ? u.value : d.value), b = e(() => n(h.value) ? l.value : h.value);
	return {
		allowHalfLocal: _,
		colorsLocal: v,
		iconsLocal: y,
		maxLocal: g,
		sizeLocal: e(() => m.value in r ? r[m.value] : m.value),
		voidIconLocal: b
	};
}
//#endregion
export { i as default };
