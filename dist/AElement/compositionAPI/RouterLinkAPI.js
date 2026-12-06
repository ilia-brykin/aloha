import { computed as e, toRef as t } from "vue";
//#region src/AElement/compositionAPI/RouterLinkAPI.js
function n(n) {
	let r = t(n, "disabled"), i = t(n, "to"), a = t(n, "type");
	return { isRouterLink: e(() => a.value === "link" && !!i.value && !r.value) };
}
//#endregion
export { n as default };
