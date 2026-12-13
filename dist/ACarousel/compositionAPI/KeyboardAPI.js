import { computed as e, toRef as t } from "vue";
//#region src/ACarousel/compositionAPI/KeyboardAPI.js
function n(n, { isDisabledLocal: r = e(() => !1), toFirstSlide: i = () => {}, toLastSlide: a = () => {}, toNextSlide: o = () => {}, toPreviousSlide: s = () => {} }) {
	let c = t(n, "direction"), l = (e) => c.value === "vertical" ? {
		next: "ArrowDown",
		previous: "ArrowUp"
	} : getComputedStyle(e.currentTarget).direction === "rtl" ? {
		next: "ArrowLeft",
		previous: "ArrowRight"
	} : {
		next: "ArrowRight",
		previous: "ArrowLeft"
	};
	return { onKeydownTablist: (e) => {
		let t = l(e), n;
		if (e.key === t.next) n = o;
		else if (e.key === t.previous) n = s;
		else if (e.key === "Home") n = i;
		else if (e.key === "End") n = a;
		else return;
		e.preventDefault(), !r.value && n({ withFocus: !0 });
	} };
}
//#endregion
export { n as default };
