import { computed as e, toRef as t } from "vue";
//#region src/AMenu/AMenuPanel/compositionAPI/PanelOpenAPI.js
function n(n, { openedLevelIndex: r = e(() => -1) }) {
	let i = t(n, "isPanelMain"), a = t(n, "isSearchActive"), o = t(n, "panelParentsOpen"), s = e(() => a.value ? !1 : i.value ? o.value.length === 0 : o.value.length ? r.value === o.value.length - 1 : !1);
	return {
		isChildPanelOpen: e(() => {
			if (i.value) return o.value.length > 0;
			let e = r.value;
			return e !== -1 && e !== o.value.length - 1;
		}),
		isPanelOpen: s
	};
}
//#endregion
export { n as default };
