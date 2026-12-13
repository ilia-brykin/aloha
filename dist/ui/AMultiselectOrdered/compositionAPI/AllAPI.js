import { AKeyId as e } from "../../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
import { cloneDeep as r, filter as i, forEach as a } from "lodash-es";
//#region src/ui/AMultiselectOrdered/compositionAPI/AllAPI.js
function o(o, { changeModel: s = () => {}, dataExtraLocalFiltered: c = t(() => []), dataSortFiltered: l = t(() => []), modelValueFiltered: u = t(() => []) }) {
	let d = n(o, "disabled"), f = n(o, "modelValue"), p = t(() => d.value || u.value.length === 0), m = t(() => d.value || c.value.length === 0 && l.value.length === 0), h = () => {
		if (m.value) return;
		let t = r(f.value);
		a(c.value, (n) => {
			t.push(n[e]);
		}), a(l.value, (n) => {
			t.push(n[e]);
		}), s({ model: t });
	}, g = t(() => {
		let e = {};
		return a(u.value, (t) => {
			e[t] = !0;
		}), e;
	});
	return {
		deselectAll: () => {
			p.value || s({ model: i(f.value, (e) => !g.value[e]) });
		},
		disabledDeselectAll: p,
		disabledSelectAll: m,
		selectAll: h
	};
}
//#endregion
export { o as default };
