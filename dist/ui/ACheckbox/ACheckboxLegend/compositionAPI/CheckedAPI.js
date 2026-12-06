import { AKeyId as e } from "../../../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
import { forEach as r, isEmpty as i } from "lodash-es";
//#region src/ui/ACheckbox/ACheckboxLegend/compositionAPI/CheckedAPI.js
function a(a) {
	let o = n(a, "data"), s = n(a, "modelValueObj"), c = t(() => {
		let t = {
			indeterminate: void 0,
			checkedAll: !1,
			checkedSome: !1,
			uncheckedSome: !1
		};
		return i(s.value) || (r(o.value, (n) => {
			let r = n[e];
			if (s.value[r] ? t.checkedSome = !0 : t.uncheckedSome = !0, t.checkedSome && t.uncheckedSome) return t.indeterminate = !0, !1;
		}), t.checkedSome && !t.uncheckedSome && (t.checkedAll = !0)), t;
	});
	return {
		isCheckedAll: t(() => c.value.checkedAll),
		isIndeterminate: t(() => c.value.indeterminate)
	};
}
//#endregion
export { a as default };
