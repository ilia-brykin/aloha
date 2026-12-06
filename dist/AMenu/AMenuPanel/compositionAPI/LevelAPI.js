import { computed as e, toRef as t } from "vue";
//#region src/AMenu/AMenuPanel/compositionAPI/LevelAPI.js
function n(n) {
	let r = t(n, "panelParentsOpen"), i = t(n, "parentId"), a = e(() => r.value.indexOf(i.value));
	return {
		openedLevelIndex: a,
		styleZIndex: e(() => {
			if (a.value !== -1) return `z-index: ${a.value + 2};`;
		})
	};
}
//#endregion
export { n as default };
