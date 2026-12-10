import { aSortBy as e } from "../../../utils/utils.js";
import t from "../../../const/AKeyId.js";
import { aFirst as n, aLast as r } from "../../../utils/utilsArray.js";
import { computed as i, toRef as a } from "vue";
import { findIndex as o, findLastIndex as s, forEach as c, get as l, isNil as u, range as d, toNumber as f, uniqBy as p } from "lodash-es";
// src/ui/ASlider/compositionAPI/DataAPI.js
function m(m) {
	let h = a(m, "data"), g = a(m, "isDataSimpleArray"), _ = a(m, "keyId"), v = a(m, "max"), y = a(m, "min"), b = a(m, "step"), x = i(() => {
		let e = d(y.value, v.value + b.value, b.value), n = b.value.toString().split(".")[1]?.length || 0, r = [];
		return c(e, (e) => {
			let i = Number(e.toFixed(n));
			r.push({ [t]: i });
		}), r;
	}), S = i(() => {
		let n = [];
		g.value ? c(h.value, (e) => {
			u(e) || n.push({ [t]: f(e) });
		}) : c(h.value, (e) => {
			let r = l(e, _.value);
			u(r) || n.push({ [t]: f(r) });
		});
		let r = e(n, t);
		if (r = p(r, t), !u(y.value)) {
			let e = o(r, (e) => e[t] >= y.value);
			e !== -1 && (r = r.slice(e));
		}
		if (!u(v.value)) {
			let e = s(r, (e) => e[t] <= v.value);
			e !== -1 && (r = r.slice(0, e + 1));
		}
		return r;
	}), C = i(() => h.value?.length && S.value.length ? S.value : x.value), w = i(() => n(C.value)?.[t]);
	return {
		dataLocal: C,
		maxValueDataLocal: i(() => r(C.value)?.[t]),
		minValueDataLocal: w
	};
}
export { m as default };
