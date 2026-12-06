import { toRef as e } from "vue";
import { isFunction as t } from "lodash-es";
//#region src/ui/ADatepicker/panel/APanelYear/compositionAPI/SelectAPI.js
function n(n, { emit: r }) {
	let i = e(n, "disabledYear"), a = (e) => !!(t(i.value) && i.value(e));
	return {
		isDisabled: a,
		selectYear: ({ year: e, isButtonClick: t }) => {
			a(e) || r("select", {
				year: e,
				isButtonClick: t
			});
		}
	};
}
//#endregion
export { n as default };
