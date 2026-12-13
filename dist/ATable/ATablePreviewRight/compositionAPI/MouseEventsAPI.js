import { ref as e } from "vue";
import { get as t } from "lodash-es";
//#region src/ATable/ATablePreviewRight/compositionAPI/MouseEventsAPI.js
function n({ emit: n }, { previewRef: r = e(void 0) }) {
	return {
		mousedown: ({ clientWidth: e }) => {
			n("mousedownResizePreviewRight", { clientWidth: e });
		},
		mousemove: ({ clientX: e }) => {
			n("mousemoveResizePreviewRight", {
				clientX: e,
				previewRef: r.value
			});
		},
		mouseup: () => {
			n("mouseupResizePreviewRight", { previewRightWidth: t(r, "value.offsetWidth") });
		}
	};
}
//#endregion
export { n as default };
