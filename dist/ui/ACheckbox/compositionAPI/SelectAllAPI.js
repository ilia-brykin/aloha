import { AKeyId as e } from "../../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
import { get as r, isFunction as i } from "lodash-es";
//#region src/ui/ACheckbox/compositionAPI/SelectAllAPI.js
function a(a, { dataExtra: o = t(() => []), dataValid: s = t(() => []), modelValueObj: c = t(() => ({})), onChangeModelValue: l = () => {}, searching: u = t(() => !1), searchingElements: d = t(() => ({})), searchingElementsExtra: f = t(() => ({})) }) {
	let p = n(a, "disabled"), m = n(a, "isDeselectAll"), h = n(a, "isSelectAll"), g = n(a, "keyDisabled"), _ = n(a, "keyDisabledCallback"), v = n(a, "modelValue"), y = (e) => !!(i(_.value) && _.value({ item: e }) || g.value && r(e, g.value)), b = (e, t) => e.filter((e) => y(e) ? !1 : !u.value || !!t[e._a_id]), x = t(() => [...b(o.value, f.value), ...b(s.value, d.value)].map((t) => t[e])), S = t(() => !!h.value), C = t(() => !!m.value), w = t(() => S.value || C.value), T = t(() => !!p.value || x.value.every((e) => c.value[e])), E = t(() => !!p.value || !x.value.some((e) => c.value[e]));
	return {
		hasSelectAllButtons: w,
		isDeselectAllDisabled: E,
		isDeselectAllVisible: C,
		isSelectAllDisabled: T,
		isSelectAllVisible: S,
		onDeselectAll: (e) => {
			if (E.value) return;
			let t = {};
			x.value.forEach((e) => {
				t[e] = !0;
			}), l({
				model: (v.value || []).filter((e) => !t[e]),
				$event: e
			});
		},
		onSelectAll: (e) => {
			if (T.value) return;
			let t = [...v.value || []];
			x.value.forEach((e) => {
				c.value[e] || t.push(e);
			}), l({
				model: t,
				$event: e
			});
		}
	};
}
//#endregion
export { a as default };
