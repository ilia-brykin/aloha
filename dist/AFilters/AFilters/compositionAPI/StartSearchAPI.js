import { toRef as e } from "vue";
//#region src/AFilters/AFilters/compositionAPI/StartSearchAPI.js
function t(t, { emit: n }, { onUpdateModelFilters: r = () => {} }) {
	let i = e(t, "appliedModel"), a = e(t, "unappliedModel");
	return { startSearch: () => {
		n("update:appliedModel", a.value), n("startSearch", { model: a.value }), setTimeout(() => {
			r({ fullModel: i.value });
		});
	} };
}
//#endregion
export { t as default };
