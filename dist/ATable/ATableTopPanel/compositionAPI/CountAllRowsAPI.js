import e from "../../../compositionAPI/AFiltersAPI.js";
import { computed as t, toRef as n } from "vue";
// src/ATable/ATableTopPanel/compositionAPI/CountAllRowsAPI.js
function r(r) {
	let i = n(r, "countAllRows"), { filterFloat: a } = e();
	return { countAllRowsFormatted: t(() => `(${a(i.value, { digits: 0 })})`) };
}
export { r as default };
