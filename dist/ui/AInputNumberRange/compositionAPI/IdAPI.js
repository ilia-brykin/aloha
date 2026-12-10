import { computed as e } from "vue";
// src/ui/AInputNumberRange/compositionAPI/IdAPI.js
function t({ htmlIdLocal: t = e(() => "") }) {
	let n = e(() => `${t.value}_min`);
	return {
		idMax: e(() => `${t.value}_max`),
		idMin: n
	};
}
export { t as default };
