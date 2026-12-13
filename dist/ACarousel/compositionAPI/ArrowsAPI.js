import { ChevronDown as e, ChevronLeft as t, ChevronRight as n, ChevronUp as r } from "../utils/icons.js";
import { computed as i, toRef as a } from "vue";
//#region src/ACarousel/compositionAPI/ArrowsAPI.js
function o(o, { count: s = i(() => 0) }) {
	let c = a(o, "arrowNextIcon"), l = a(o, "arrowPreviousIcon"), u = a(o, "arrowsShow"), d = a(o, "direction"), f = i(() => u.value && s.value > 1), p = i(() => d.value === "vertical"), m = i(() => l.value || (p.value ? r : t));
	return {
		arrowNextIconLocal: i(() => c.value || (p.value ? e : n)),
		arrowPreviousIconLocal: m,
		arrowsShowLocal: f
	};
}
//#endregion
export { o as default };
