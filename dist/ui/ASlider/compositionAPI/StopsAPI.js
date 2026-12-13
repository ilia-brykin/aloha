import { computed as e, toRef as t } from "vue";
import { forEach as n } from "lodash-es";
//#region src/ui/ASlider/compositionAPI/StopsAPI.js
function r(r, { dataLocal: i = e(() => []) }) {
	let a = t(r, "showStops"), o = t(r, "vertical"), s = e(() => 1 / (i.value.length - 1) * 100);
	return {
		getStopStyle: (e) => o.value ? { bottom: `${e}%` } : { left: `${e}%` },
		stops: e(() => {
			if (!a.value) return [];
			let e = [];
			return n(i.value, (t, n) => {
				if (n > 0 && n < i.value.length - 1) {
					let t = n * s.value;
					e.push({
						stylesVertical: { bottom: `${t}%` },
						stylesHorizontal: { left: `${t}%` }
					});
				}
			}), e;
		})
	};
}
//#endregion
export { r as default };
