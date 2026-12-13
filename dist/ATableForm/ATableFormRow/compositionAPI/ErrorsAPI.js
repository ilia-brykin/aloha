import { computed as e, ref as t, toRef as n } from "vue";
import { cloneDeep as r, forEach as i, isEmpty as a } from "lodash-es";
//#region src/ATableForm/ATableFormRow/compositionAPI/ErrorsAPI.js
function o(o) {
	let s = n(o, "columns"), c = t({});
	return {
		errorsLocal: c,
		hasErrors: e(() => !a(c.value)),
		optionsListForErrors: e(() => {
			let e = [];
			return i(s.value, (t) => {
				let n = r(t.formElement) || {};
				n.type = n.type || "text", n.label = n.label || t.label, n.id = n.id || t.id, e.push(n);
			}), e;
		})
	};
}
//#endregion
export { o as default };
