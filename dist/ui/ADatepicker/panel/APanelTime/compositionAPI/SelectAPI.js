import e from "../../../../../const/AKeysCode.js";
import { toRef as t } from "vue";
import { isFunction as n } from "lodash-es";
//#region src/ui/ADatepicker/panel/APanelTime/compositionAPI/SelectAPI.js
function r(r, { emit: i }) {
	let a = t(r, "disabledTime"), o = (e, t) => {
		n(a.value) && a.value(e) || i("select", new Date(e), t);
	};
	return {
		keypress: (t, n, r) => {
			(t.keyCode === e.enter || t.keyCode === e.space) && (o(n, r), t.stopPropagation(), t.preventDefault());
		},
		selectTime: o
	};
}
//#endregion
export { r as default };
