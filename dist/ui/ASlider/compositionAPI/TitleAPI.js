import { computed as e, toRef as t } from "vue";
import { isFunction as n, isNumber as r } from "lodash-es";
//#region src/ui/ASlider/compositionAPI/TitleAPI.js
function i(i, { firstValue: a = e(() => 0), secondValue: o = e(() => 0) }) {
	let s = t(i, "formatValue"), c = ({ value: e }) => n(s.value) ? `${s.value({ value: e })}` : r(e) ? `${e}` : "";
	return {
		firstButtonTitle: e(() => c({ value: a.value })),
		formatValueLocal: c,
		secondButtonTitle: e(() => c({ value: o.value }))
	};
}
//#endregion
export { i as default };
