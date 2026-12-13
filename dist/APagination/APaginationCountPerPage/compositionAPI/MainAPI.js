import e from "../../../compositionAPI/AFiltersAPI.js";
import { computed as t, toRef as n } from "vue";
//#region src/APagination/APaginationCountPerPage/compositionAPI/MainAPI.js
function r(r) {
	let i = n(r, "offset"), a = n(r, "rowsLength"), o = n(r, "totalCount"), { filterCurrency: s } = e(), c = t(() => s(+i.value + 1, {
		suffix: "",
		digits: 0
	})), l = t(() => s(+i.value + a.value, {
		suffix: "",
		digits: 0
	})), u = t(() => s(o.value, {
		suffix: "",
		digits: 0
	}));
	return { extraForTranslate: t(() => ({
		start: c.value,
		current: l.value,
		count: u.value
	})) };
}
//#endregion
export { r as default };
