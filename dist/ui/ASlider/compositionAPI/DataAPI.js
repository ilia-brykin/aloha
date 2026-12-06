import { aSortBy as e } from "../../../utils/utils.js";
import { aFirst as t, aLast as n } from "../../../utils/utilsArray.js";
import r from "../../../const/AKeyId.js";
import { computed as i, toRef as a } from "vue";
import { findIndex as o, findLastIndex as s, forEach as c, get as l, isNil as u, range as d, toNumber as f, uniqBy as p } from "lodash-es";
//#region src/ui/ASlider/compositionAPI/DataAPI.js
function m(m) {
	let h = a(m, "data"), g = a(m, "isDataSimpleArray"), _ = a(m, "keyId"), v = a(m, "max"), y = a(m, "min"), b = a(m, "step"), x = i(() => {
		let e = d(y.value, v.value + b.value, b.value), t = b.value.toString().split(".")[1]?.length || 0, n = [];
		return c(e, (e) => {
			let i = Number(e.toFixed(t));
			n.push({ [r]: i });
		}), n;
	}), S = i(() => {
		let t = [];
		g.value ? c(h.value, (e) => {
			u(e) || t.push({ [r]: f(e) });
		}) : c(h.value, (e) => {
			let n = l(e, _.value);
			u(n) || t.push({ [r]: f(n) });
		});
		let n = e(t, r);
		if (n = p(n, r), !u(y.value)) {
			let e = o(n, (e) => e[r] >= y.value);
			e !== -1 && (n = n.slice(e));
		}
		if (!u(v.value)) {
			let e = s(n, (e) => e[r] <= v.value);
			e !== -1 && (n = n.slice(0, e + 1));
		}
		return n;
	}), C = i(() => h.value?.length && S.value.length ? S.value : x.value), w = i(() => t(C.value)?.[r]);
	return {
		dataLocal: C,
		maxValueDataLocal: i(() => n(C.value)?.[r]),
		minValueDataLocal: w
	};
}
//#endregion
export { m as default };
