import { computed as e, toRef as t } from "vue";
//#region src/AFilters/AFiltersHorizontal/AFiltersHorizontalFilterUi/compositionAPI/UpdateDataAPI.js
function n(n) {
	let r = t(n, "filter"), i = t(n, "updateDataKeyByIdFromFilter"), a = [
		"select",
		"multiselect",
		"radio",
		"checkbox",
		"group",
		"fieldset"
	], o = ({ dataKeyByKeyId: e, item: t }) => {
		let n = r.value.id;
		t && (n = t.id), i.value({
			filterId: n,
			dataKeyByKeyId: e
		});
	};
	return { emitForComponentsWithData: e(() => {
		let e = {};
		return a.indexOf(r.value.type) !== -1 && (e.onUpdateData = o), e;
	}) };
}
//#endregion
export { n as default };
