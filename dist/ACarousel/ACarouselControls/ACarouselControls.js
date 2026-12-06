import { getTranslatedAttributes as e } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import t from "../../AElement/AElement.js";
import { getAutoplayHtmlId as n } from "../utils/utils.js";
import { PauseFill as r, PlayFill as i } from "../utils/icons.js";
import a from "./ACarouselControlsIndicator/ACarouselControlsIndicator.js";
import { computed as o, h as s } from "vue";
//#region src/ACarousel/ACarouselControls/ACarouselControls.js
var c = {
	name: "ACarouselControls",
	props: {
		activeId: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		ariaDisabled: {
			type: Boolean,
			required: !1
		},
		data: {
			type: Array,
			required: !1,
			default: () => []
		},
		direction: {
			type: String,
			required: !1,
			default: "horizontal"
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		indicatorsShow: {
			type: Boolean,
			required: !1,
			default: !0
		},
		indicatorsType: {
			type: String,
			required: !1,
			default: "dots"
		},
		isAutoplayAvailable: {
			type: Boolean,
			required: !1
		},
		isPlaying: {
			type: Boolean,
			required: !1
		},
		parentId: {
			type: String,
			required: !0
		},
		texts: {
			type: Object,
			required: !0
		}
	},
	emits: [
		"changeActiveId",
		"keydownTablist",
		"toggleAutoplay"
	],
	setup(t) {
		return {
			ariaLabelTabsAttributes: o(() => e({
				attr: "aria-label",
				placeholder: t.texts.controlsSlides,
				extra: t.extra
			})),
			autoplayText: o(() => t.isPlaying ? t.texts.controlsStop : t.texts.controlsStart)
		};
	},
	render() {
		return !this.indicatorsShow && !this.isAutoplayAvailable ? null : s("div", { class: "a_carousel__tabs__wrapper" }, [this.isAutoplayAvailable ? s(t, {
			id: n({ parentId: this.parentId }),
			"aria-disabled": this.ariaDisabled,
			class: ["a_carousel__autoplay", { a_carousel__autoplay_playing: this.isPlaying }],
			disabled: this.disabled,
			extra: this.extra,
			iconLeft: this.isPlaying ? r : i,
			textScreenReader: this.autoplayText,
			title: this.autoplayText,
			type: "button",
			onClick: () => this.$emit("toggleAutoplay")
		}) : void 0, this.indicatorsShow ? s("div", {
			class: ["a_carousel__tabs", `a_carousel__tabs_${this.indicatorsType}`],
			role: "tablist",
			"aria-orientation": this.direction === "vertical" ? "vertical" : void 0,
			...this.ariaLabelTabsAttributes,
			onKeydown: (e) => this.$emit("keydownTablist", e)
		}, [...this.data.map((e) => s(a, {
			activeId: this.activeId,
			"aria-disabled": this.ariaDisabled,
			data: e,
			disabled: this.disabled,
			extra: this.extra,
			indicatorsType: this.indicatorsType,
			parentId: this.parentId,
			texts: this.texts,
			onChangeActiveId: (e) => this.$emit("changeActiveId", e)
		}))]) : void 0]);
	}
};
//#endregion
export { c as default };
