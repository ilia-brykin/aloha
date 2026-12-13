import { computed as e, toRef as t } from "vue";
import { isArray as n, isPlainObject as r, size as i } from "lodash-es";
//#region src/ui/AInputFile/compositionAPI/ModelAPI.js
function a(a) {
	let o = t(a, "isMultiple"), s = t(a, "modelValue"), c = e(() => o.value ? !!(n(s.value) && s.value.length > 0) : !!(r(s.value) && i(s.value) > 0));
	return {
		isModel: c,
		modelValueListLocal: e(() => c.value ? o.value ? s.value : [s.value] : [])
	};
}
//#endregion
export { a as default };
