import { computed as e, toRef as t } from "vue";
//#region src/AMenu/AMenuPanelLink/compositionAPI/ChildrenAPI.js
function n(n, { id: r = e(() => void 0) }) {
	let i = t(n, "dataProParentChildren"), a = t(n, "item");
	return { countChildren: e(() => {
		let e = i.value[r.value];
		return a.value.to && !e?.length ? 0 : e && e.length;
	}) };
}
//#endregion
export { n as default };
