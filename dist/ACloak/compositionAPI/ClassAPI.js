import { computed as e, toRef as t } from "vue";
//#region src/ACloak/compositionAPI/ClassAPI.js
function n(n) {
	let r = t(n, "align"), i = t(n, "size"), a = t(n, "textAlign");
	return {
		classAlign: e(() => `a_text_${r.value}`),
		classForBox: e(() => a.value === "left" ? "a_cloak__box_text_left" : "a_cloak__box_text_right"),
		classTextSize: e(() => `a_fs_${i.value}`)
	};
}
//#endregion
export { n as default };
