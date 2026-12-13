import { AKeyId as e } from "../../const/AKeys.js";
import { computed as t, toRef as n, watch as r } from "vue";
import { forEach as i, get as a, isNil as o } from "lodash-es";
//#region src/AAccordion/compositionAPI/IndexesForOpenAPI.js
function s(s, { idsForOpen: c = t(() => []), dataWithIds: l = t(() => []) }) {
	let u = n(s, "indexesForOpen"), d = n(s, "keyChildren"), f = ({ indexForOpen: t }) => {
		let n = `${t}`.replaceAll(".", `.${d.value}.`);
		return n += `.${e}`, n;
	}, p = ({ isInit: t } = {}) => {
		if (t && !u.value.length) return;
		let n = [];
		d.value ? i(u.value, (e) => {
			let t = a(l.value, f({ indexForOpen: e }));
			o(t) || n.push(t);
		}) : i(u.value, (t) => {
			let r = a(l.value, `${t}.${e}`);
			o(r) || n.push(r);
		}), c.value = n;
	};
	return r(u, () => {
		p();
	}), { initIdsFromIndexesForOpen: () => {
		p({ isInit: !0 });
	} };
}
//#endregion
export { s as default };
