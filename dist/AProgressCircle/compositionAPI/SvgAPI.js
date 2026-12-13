import { computed as e, toRef as t } from "vue";
//#region src/AProgressCircle/compositionAPI/SvgAPI.js
function n(n) {
	let r = t(n, "rotate"), i = t(n, "strokeWidth"), a = e(() => {
		let e = 100 + i.value;
		return `0 0 ${e} ${e}`;
	});
	return {
		svgTransform: e(() => `transform: rotate(${r.value - 90}deg);`),
		svgViewBox: a
	};
}
//#endregion
export { n as default };
