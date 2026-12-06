import e from "../../../const/AKeysCode.js";
import { computed as t, toRef as n } from "vue";
//#region src/APagination/APaginationCountPerPage/compositionAPI/LimitAPI.js
function r(r, { emit: i }) {
	let a = n(r, "isLoadingTable"), o = n(r, "limit"), s = t(() => `${o.value}`), c = (e) => {
		a.value || i("update:limit", +e);
	};
	return {
		changeLimit: c,
		changeLimitFromSelect: ({ model: e }) => {
			c(e);
		},
		keyDownChangeLimit: (t, n) => {
			(t.keyCode === e.enter || t.keyCode === e.space) && (c(n), t.stopPropagation(), t.preventDefault());
		},
		limitString: s
	};
}
//#endregion
export { r as default };
