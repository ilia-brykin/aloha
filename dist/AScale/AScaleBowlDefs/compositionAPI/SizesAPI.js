import { computed as e, toRef as t } from "vue";
//#region src/AScale/AScaleBowlDefs/compositionAPI/SizesAPI.js
function n(n) {
	let r = t(n, "bowlThreadHeight"), i = t(n, "bowlThreadWidth"), a = t(n, "bowlThreadPaddingX"), o = t(n, "bowlWidth"), s = t(n, "bowlRadius"), c = e(() => {
		let e = a.value, t = a.value + i.value / 2, n = a.value + i.value;
		return `${e},1 ${t},${1 - r.value} ${n},1`;
	});
	return {
		bowlD: e(() => `m0,0 a${s.value},${s.value} 0 1,0 ${o.value},0 z`),
		bowlThreadPoints: c
	};
}
//#endregion
export { n as default };
