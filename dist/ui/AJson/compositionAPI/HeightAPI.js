import { computed as e, toRef as t } from "vue";
// src/ui/AJson/compositionAPI/HeightAPI.js
function n(n) {
	let r = t(n, "heightCss");
	return {
		styleHeight: e(() => {
			if (r.value) return `height: ${r.value}`;
		}),
		styleMaxHeight: e(() => {
			if (r.value) return `max-height: ${r.value}`;
		})
	};
}
export { n as default };
