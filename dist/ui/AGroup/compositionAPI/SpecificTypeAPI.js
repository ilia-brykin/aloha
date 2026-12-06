import { typesMapDatepickerRange as e } from "../../ADatepickerRange/utils/Types.js";
import { typesMapInputNumberRange as t } from "../../AInputNumberRange/utils/Types.js";
import { computed as n, toRef as r } from "vue";
import { forEach as i, isUndefined as a } from "lodash-es";
//#region src/ui/AGroup/compositionAPI/SpecificTypeAPI.js
function o(o) {
	let s = r(o, "children");
	return { specificAttributes: n(() => {
		let n = {};
		return i(s.value, (r) => {
			let i = t[r.type], o = e[r.type];
			i && a(r.inputWidth) && (n[r.id] = { inputWidth: "auto" }), o && (n[r.id] = {
				inputWidth: "inherit",
				inputAttributes: { style: "min-width: 181px" }
			});
		}), n;
	}) };
}
//#endregion
export { o as default };
