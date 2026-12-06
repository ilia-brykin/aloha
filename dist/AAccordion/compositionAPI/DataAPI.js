import { AKeyId as e } from "../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
import { cloneDeep as r, forEach as i, get as a, isNil as o } from "lodash-es";
//#region src/AAccordion/compositionAPI/DataAPI.js
function s(s) {
	let c = n(s, "data"), l = n(s, "keyId"), u = n(s, "keyChildren"), d = ({ items: t, parentIds: n = "" }) => {
		i(t, (t, r) => {
			let i = a(t, l.value), s;
			s = o(i) ? `${n}${r}` : `${n}${i}`, t[e] = s;
			let c = t[u.value];
			c && c.length && d({
				items: c,
				parentIds: `${s}_`
			});
		});
	};
	return { dataWithIds: t(() => {
		let e = r(c.value);
		return d({ items: e }), e;
	}) };
}
//#endregion
export { s as default };
