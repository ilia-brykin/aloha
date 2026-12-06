import e from "../../compositionAPI/AFiltersAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/AProgress/compositionAPI/ValuePercentAPI.js
function r(r, { widthPercent: i = t(() => 0) }) {
	let a = n(r, "valueTextInteger"), { filterCurrency: o } = e();
	return { valuePercent: t(() => a.value ? o(i.value, {
		suffix: "%",
		digits: 0
	}) : o(i.value, {
		suffix: "%",
		digits: 2
	})) };
}
//#endregion
export { r as default };
