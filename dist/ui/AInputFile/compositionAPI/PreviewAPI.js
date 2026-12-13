import { isImageFile as e } from "../utils/utils.js";
import { onBeforeUnmount as t, toRef as n } from "vue";
//#region src/ui/AInputFile/compositionAPI/PreviewAPI.js
function r(r) {
	let i = n(r, "isPreview"), a = /* @__PURE__ */ new Map();
	return t(() => {
		a.forEach((e) => URL.revokeObjectURL(e)), a.clear();
	}), {
		getPreviewUrl: (t) => {
			if (!i.value) return;
			if (t.previewUrl) return t.previewUrl;
			let n = t.file;
			if (e(n) && typeof URL < "u" && URL.createObjectURL) return a.has(n) || a.set(n, URL.createObjectURL(n)), a.get(n);
		},
		releasePreviewUrl: (e) => {
			let t = e?.file;
			t && a.has(t) && (URL.revokeObjectURL(a.get(t)), a.delete(t));
		}
	};
}
//#endregion
export { r as default };
