import { computed as e, toRef as t } from "vue";
//#region src/ACarousel/ACarouselBtn/compositionAPI/TextAPI.js
function n(n) {
	let r = t(n, "texts"), i = t(n, "type");
	return { btnTitle: e(() => {
		if (i.value === "previous") return r.value.previousSlide;
		if (i.value === "next") return r.value.nextSlide;
	}) };
}
//#endregion
export { n as default };
