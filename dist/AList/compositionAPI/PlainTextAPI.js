import e from "../../filters/filterList.js";
import { computed as t, toRef as n } from "vue";
//#region src/AList/compositionAPI/PlainTextAPI.js
function r(r) {
	let i = n(r, "data"), a = n(r, "isDataSimpleArray"), o = n(r, "keyChildren"), s = n(r, "keyLabel"), c = n(r, "keyLabelCallback"), l = n(r, "separator");
	return { plainText: t(() => e(i.value, {
		isHtml: !1,
		keyLabel: s.value,
		keyLabelCallback: c.value,
		keyChildren: o.value,
		isSimpleArray: a.value,
		separator: l.value
	})) };
}
//#endregion
export { r as default };
