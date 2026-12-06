import { computed as e, toRef as t } from "vue";
//#region src/AWizard/compositionAPI/TeleportAPI.js
function n(n) {
	let r = t(n, "toolbarBottomTeleportId"), i = e(() => !!r.value);
	return {
		toolbarBottomTeleportSelector: e(() => {
			if (i.value) return `#${r.value}`;
		}),
		useTeleportToolbarBottom: i
	};
}
//#endregion
export { n as default };
