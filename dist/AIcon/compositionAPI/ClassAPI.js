import { computed as e, toRef as t } from "vue";
//#region src/AIcon/compositionAPI/ClassAPI.js
function n(n, { isIconSvg: r = e(() => !1) }) {
	let i = t(n, "icon");
	return { iconClass: e(() => {
		if (!r.value) return `a_icon_${i.value || "_NoImage"}`;
	}) };
}
//#endregion
export { n as default };
