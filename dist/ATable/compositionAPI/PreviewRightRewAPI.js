import { ref as e } from "vue";
//#region src/ATable/compositionAPI/PreviewRightRewAPI.js
var t = e(void 0);
function n() {
	return {
		previewRef: t,
		removePreviewRef: () => {
			t.value = void 0;
		}
	};
}
//#endregion
export { n as default };
