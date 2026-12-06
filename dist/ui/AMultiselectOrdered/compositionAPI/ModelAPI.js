import { setFocusToElement as e } from "../../../utils/utilsDOM.js";
import { computed as t, nextTick as n, toRef as r } from "vue";
import { cloneDeep as i, filter as a, findIndex as o, isArray as s } from "lodash-es";
//#region src/ui/AMultiselectOrdered/compositionAPI/ModelAPI.js
function c(c, { changeModel: l = () => {}, dataKeyByKeyIdLocal: u = t(() => ({})) }) {
	let d = r(c, "modelValue"), f = t(() => !s(d.value) || !d.value.length ? [] : a(d.value, (e) => u.value[e]));
	return {
		changeModelFromSelect: ({ model: e }) => {
			if (s(e) && e.length) {
				let t = i(d.value);
				t.push(...e), l({ model: t });
			}
		},
		deleteItem: ({ modelValue: e }) => {
			let t = o(d.value, (t) => t === e), n = i(d.value);
			n.splice(t, 1), l({ model: n });
		},
		modelValueFiltered: f,
		onDownItem: async ({ index: t, idForFocus: r }) => {
			let a = t + 1, s = f.value[t], c = f.value[a], u = o(d.value, (e) => e === s), p = o(d.value, (e) => e === c), m = i(d.value);
			[m[u], m[p]] = [m[p], m[u]], l({ model: m }), await n(), e({ selector: `#${r}` });
		},
		onUpItem: async ({ index: t, idForFocus: r }) => {
			let a = t - 1, s = f.value[t], c = f.value[a], u = o(d.value, (e) => e === s), p = o(d.value, (e) => e === c), m = i(d.value);
			[m[u], m[p]] = [m[p], m[u]], l({ model: m }), await n(), e({ selector: `#${r}` });
		}
	};
}
//#endregion
export { c as default };
