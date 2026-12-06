import { computed as e, toRef as t } from "vue";
//#region src/ACarousel/compositionAPI/TextsAPI.js
var n = {
	nextSlide: "_A_CAROUSEL_NEXT_SLIDE_",
	previousSlide: "_A_CAROUSEL_PREVIOUS_SLIDE_",
	controlsSlide: "_A_CAROUSEL_CONTROLS_SLIDE_{{number}}_",
	controlsSlides: "_A_CAROUSEL_CONTROLS_SLIDES_",
	controlsStart: "_A_CAROUSEL_CONTROLS_START_",
	controlsStop: "_A_CAROUSEL_CONTROLS_STOP_",
	itemAriaLabel: "_A_CAROUSEL_ITEM_ARIA_LABEL_{{number}}_{{count}}_"
};
function r(r) {
	let i = t(r, "texts");
	return { textsLocal: e(() => ({
		...n,
		...i.value
	})) };
}
//#endregion
export { n as CAROUSEL_TEXTS_DEFAULT, r as default };
