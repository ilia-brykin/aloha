import { computed as e, toRef as t } from "vue";
//#region src/AProgressCircle/compositionAPI/CircleAPI.js
function n(n, { widthPercent: r = e(() => 0) }) {
	let i = t(n, "strokeWidth"), a = 2 * Math.PI * 50, o = e(() => r.value * a / 100), s = e(() => `${o.value}px ${a - o.value}px`);
	return {
		circleStyles: e(() => `stroke-dasharray: ${s.value};`),
		cxCy: e(() => 50 + i.value / 2),
		radius: 50
	};
}
//#endregion
export { n as default };
