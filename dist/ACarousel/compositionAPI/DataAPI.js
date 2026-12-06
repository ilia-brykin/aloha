import { AKeyId as e, AKeyIndex as t, AKeyLabel as n } from "../../const/AKeys.js";
import { computed as r, toRef as i } from "vue";
import { cloneDeep as a, forEach as o, get as s, isNil as c } from "lodash-es";
//#region src/ACarousel/compositionAPI/DataAPI.js
function l(l) {
	let u = i(l, "data"), d = i(l, "keyId"), f = i(l, "keyLabel"), p = r(() => {
		let r = a(u.value) || [];
		return o(r, (r, i) => {
			let a = d.value ? s(r, d.value) : void 0;
			r[e] = c(a) || a === "" ? i : a, r[t] = i, r[n] = f.value ? s(r, f.value) : void 0;
		}), r;
	});
	return {
		count: r(() => p.value.length),
		dataLocal: p
	};
}
//#endregion
export { l as default };
