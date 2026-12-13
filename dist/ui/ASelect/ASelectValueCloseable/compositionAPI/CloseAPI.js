import { AKeyId as e } from "../../../../const/AKeys.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/ASelect/ASelectValueCloseable/compositionAPI/CloseAPI.js
function r(r, { emit: i }) {
	let a = n(r, "data"), o = t(() => a.value[e]);
	return { closeModel: ({ $event: e }) => {
		i("changeModelValue", {
			currentValue: o.value,
			$event: e,
			isSelected: !0
		});
	} };
}
//#endregion
export { r as default };
