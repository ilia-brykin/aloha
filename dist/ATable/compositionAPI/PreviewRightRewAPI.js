import { ref as e } from "vue";
// src/ATable/compositionAPI/PreviewRightRewAPI.js
var t = e(void 0);
function n() {
	return {
		previewRef: t,
		removePreviewRef: () => {
			t.value = void 0;
		}
	};
}
export { n as default };
