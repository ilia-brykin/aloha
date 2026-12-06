import e from "../../utils/EventBus.js";
import { computed as t, ref as n, toRef as r } from "vue";
import { cloneDeep as i } from "lodash-es";
//#region src/ATable/compositionAPI/SortChangeAPI.js
function a(a, { emit: o }, { modelSortLocal: s = n([]), closePreviewAll: c = () => {} }) {
	let l = r(a, "id"), u = r(a, "isSortingMultiColumn"), d = r(a, "sortingMultiColumnKey"), f = t(() => `${d.value}Key`), p = (e) => u.value && e[f.value], m = ({ sortId: e }) => {
		let t = s.value.indexOf(e);
		if (t !== -1) {
			s.value.splice(t, 1, `-${e}`);
			return;
		}
		let n = s.value.indexOf(`-${e}`);
		n === -1 ? s.value.push(e) : s.value.splice(n, 1);
	}, h = ({ sortId: e }) => {
		s.value = s.value.indexOf(e) === -1 ? s.value.indexOf(`-${e}`) === -1 ? [e] : [] : [`-${e}`];
	};
	return { changeModelSort: ({ sortId: t, $event: n, modelAll: r }) => {
		r ? s.value = r : p(n) ? m({ sortId: t }) : h({ sortId: t }), o("changeSorting", { modelSort: i(s.value) }), e.$emit("changeTableSorting", {
			modelSort: i(s.value),
			tableId: l.value
		}), c();
	} };
}
//#endregion
export { a as default };
