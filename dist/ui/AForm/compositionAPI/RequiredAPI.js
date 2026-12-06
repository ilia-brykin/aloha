import { computed as e, toRef as t } from "vue";
import { forEach as n } from "lodash-es";
//#region src/ui/AForm/compositionAPI/RequiredAPI.js
function r(r) {
	let i = t(r, "data"), a = t(r, "isRequired"), o = t(r, "readonly");
	return { isRequiredLocal: e(() => {
		if (o.value) return !1;
		if (a.value) return !0;
		let e = !1;
		return n(i.value, (t) => {
			if (t.required) return e = !0, !1;
		}), e;
	}) };
}
//#endregion
export { r as default };
