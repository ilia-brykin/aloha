import { AKeyId as e } from "../../const/AKeys.js";
import { ref as t, toRef as n, watch as r } from "vue";
import { cloneDeep as i, filter as a, isEqual as o, isUndefined as s, startsWith as c } from "lodash-es";
//#region src/AAccordion/compositionAPI/ToggleAPI.js
function l(l, { emit: u }) {
	let d = n(l, "alwaysOpen"), f = n(l, "disabled"), p = n(l, "idsForOpenDefault"), m = n(l, "modelValue"), h = n(l, "oneItemAlwaysOpen"), g = n(l, "prevent"), _ = n(l, "stop"), v = t([]), y = () => {
		v.value = s(m.value) ? [...p.value] : [...m.value];
	}, b = ({ currentId: e, isOpen: t }) => {
		t ? v.value = a(v.value, (t) => t !== e && !c(t, `${e}_`)) : v.value = [...v.value, e];
	}, x = ({ currentId: e, parentsIds: t, isOpen: n }) => {
		if (n) {
			if (h.value) return;
			v.value = t;
		} else v.value = [...t, e];
	};
	return r(p, (e) => {
		o(e, v.value) || (v.value = i(e));
	}), r(m, (e) => {
		!s(e) && !o(e, v.value) && (v.value = [...e]);
	}), r(v, (e) => {
		o(e, m.value) || u("update:modelValue", [...e]);
	}), {
		idsForOpen: v,
		initIdsForOpen: y,
		toggleLocal: ({ item: t, parentsIds: n, isOpen: r, $event: a }) => {
			if (f.value || t.disabled) return;
			let o = i(n), s = t[e];
			d.value ? b({
				currentId: s,
				isOpen: r
			}) : x({
				parentsIds: o,
				currentId: s,
				isOpen: r
			}), u("toggle", {
				idsForOpen: v.value,
				currentId: s,
				parentsIds: o,
				isOpen: r,
				$event: a,
				item: t
			}), _.value && a && a.stopPropagation(), g.value && a && a.preventDefault();
		}
	};
}
//#endregion
export { l as default };
