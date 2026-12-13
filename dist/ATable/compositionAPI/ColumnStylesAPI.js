import e from "../../compositionAPI/ARemPxAPI.js";
import t from "./ColumnAdditionalSpaceAPI.js";
import { computed as n, inject as r, toRef as i } from "vue";
//#region src/ATable/compositionAPI/ColumnStylesAPI.js
function a(a) {
	let o = i(a, "column"), s = r("columnWidthDefault"), c = r("useRem"), { additionalWidthForCurrentColumn: l } = t(a), { scalePxWithRem: u } = e(), d = n(() => c.value ? u(o.value.width) || s.value : o.value.width || s.value), f = n(() => d.value + l.value), p = n(() => `width: ${f.value}px; min-width: ${f.value}px; max-width: ${f.value}px;`);
	return { columnsStyles: n(() => o.value.style ? `${p.value} ${o.value.style}` : p.value) };
}
//#endregion
export { a as default };
