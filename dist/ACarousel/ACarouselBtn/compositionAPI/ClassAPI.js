import { computed as e, toRef as t } from "vue";
//#region src/ACarousel/ACarouselBtn/compositionAPI/ClassAPI.js
function n(n) {
	let r = t(n, "type");
	return { btnClass: e(() => `a_carousel__arrow_${r.value}`) };
}
//#endregion
export { n as default };
