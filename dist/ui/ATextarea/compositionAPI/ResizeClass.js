import { computed as e, toRef as t } from "vue";
//#region src/ui/ATextarea/compositionAPI/ResizeClass.js
function n(n) {
	let r = t(n, "resize"), i = {
		v: "a_textarea_resize_v",
		h: "a_textarea_resize_h",
		none: "a_textarea_resize_none",
		auto: ""
	};
	return { resizeClass: e(() => i[r.value]) };
}
//#endregion
export { n as default };
