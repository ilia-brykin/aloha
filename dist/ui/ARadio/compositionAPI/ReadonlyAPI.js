import { computed as e, toRef as t } from "vue";
import { forEach as n } from "lodash-es";
//#region src/ui/ARadio/compositionAPI/ReadonlyAPI.js
function r(r, { dataKeyByKeyIdLocal: i = e(() => ({})) }) {
	let a = t(r, "isModelArray"), o = t(r, "modelValue");
	return { modelValueItemReadonly: e(() => {
		if (a.value) {
			let e;
			return o.value?.length && n(o.value, (t) => {
				if (t in i.value) return e = i.value[t], !1;
			}), e;
		}
		return i.value[o.value];
	}) };
}
//#endregion
export { r as default };
