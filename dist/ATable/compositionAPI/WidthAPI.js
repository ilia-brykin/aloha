import e from "../../compositionAPI/ARemPxAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/ATable/compositionAPI/WidthAPI.js
function r(r) {
	let i = n(r, "columnActionsWidth"), a = n(r, "columnActionsWidthDefaults"), o = n(r, "columnActionsWidthMin"), s = n(r, "columnWidthDefault"), c = n(r, "previewBoxWidth"), l = n(r, "useRem"), { scalePxWithRem: u } = e(), d = t(() => l.value ? u(i.value) : i.value), f = t(() => l.value ? u(o.value) : o.value), p = t(() => l.value ? u(s.value) : s.value), m = t(() => l.value ? u(c.value) : c.value);
	return {
		columnActionsWidthDefaultsRemLocal: t(() => l.value ? {
			default: u(a.value.default || 170),
			min: u(a.value.min || 50),
			onePlusDropdown: u(a.value.onePlusDropdown || 320),
			onePlusDropdownMin: u(a.value.onePlusDropdownMin || 200),
			btnGroupMaxWidth: u(a.value.btnGroupMaxWidth || 180)
		} : a.value),
		columnActionsWidthMinRemLocal: f,
		columnActionsWidthRemLocal: d,
		columnWidthDefaultRemLocal: p,
		previewBoxWidthRemLocal: m
	};
}
//#endregion
export { r as default };
