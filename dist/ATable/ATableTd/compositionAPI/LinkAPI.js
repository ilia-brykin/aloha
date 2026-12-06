import { computed as e, toRef as t } from "vue";
import { cloneDeep as n, forEach as r, get as i, isPlainObject as a, isString as o, isUndefined as s } from "lodash-es";
//#region src/ATable/ATableTd/compositionAPI/LinkAPI.js
function c(c) {
	let l = t(c, "column"), u = t(c, "row"), d = e(() => !!l.value.to), f = e(() => {
		if (o(l.value.to)) return l.value.to;
		if (a(l.value.to)) {
			let e = n(l.value.to), t = e.params || {}, a = e.query || {};
			if (l.value.to.nameDynamic && !l.value.to.name) {
				let t = i(u.value, l.value.to.nameDynamic);
				t && (e.name = t);
			}
			if (l.value.to.paramsDynamic) {
				let e = !1;
				if (r(l.value.to.paramsDynamic, (n, r) => {
					let a = i(u.value, n);
					if (s(a)) return e = !0, !1;
					t[r] = a;
				}), e) return;
			}
			if (l.value.to.queryDynamic) {
				let e = !1;
				if (r(l.value.to.queryDynamic, (t, n) => {
					let r = i(u.value, t);
					if (s(r)) return e = !0, !1;
					a[n] = r;
				}), e) return;
			}
			return e.params = t, e.query = a, e;
		}
	});
	return {
		classForLink: e(() => "a_btn a_btn_link a_p_0 a_text_left"),
		isLink: d,
		toLocal: f
	};
}
//#endregion
export { c as default };
