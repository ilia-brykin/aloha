import { isSameColor as e, parseColor as t, toCssColor as n } from "../utils/colorUtils.js";
import { computed as r, toRef as i } from "vue";
//#region src/ui/AColorPicker/compositionAPI/PredefineAPI.js
function a(a, { rgbaLocal: o = r(() => ({})), setColor: s = () => {} }) {
	let c = i(a, "predefine");
	return {
		predefineLocal: r(() => {
			let r = [];
			return (c.value || []).forEach((i) => {
				let a = t(i);
				a && r.push({
					value: i,
					color: a,
					cssColor: n(a),
					isSelected: e(a, o.value)
				});
			}), r;
		}),
		selectPredefine: (e) => {
			s(e.color);
		}
	};
}
//#endregion
export { a as default };
