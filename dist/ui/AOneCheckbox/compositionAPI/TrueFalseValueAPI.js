import e from "../../../const/AKeysCode.js";
import { computed as t, toRef as n } from "vue";
//#region src/ui/AOneCheckbox/compositionAPI/TrueFalseValueAPI.js
function r(r, { changeModel: i = () => {} }) {
	let a = n(r, "modelValue"), o = n(r, "trueValue"), s = n(r, "falseValue"), c = n(r, "disabled"), l = t(() => a.value === o.value), u = (e) => {
		c.value || (setTimeout(() => {
			i({
				model: l.value ? s.value : o.value,
				$event: e
			});
		}), e.stopPropagation(), e.preventDefault());
	};
	return {
		isChecked: l,
		onClick: u,
		onKeydown: (t) => {
			(t.keyCode === e.enter || t.keyCode === e.space) && u(t);
		}
	};
}
//#endregion
export { r as default };
