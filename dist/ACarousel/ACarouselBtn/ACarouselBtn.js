import e from "../../AElement/AElement.js";
import t from "./compositionAPI/ClassAPI.js";
import n from "./compositionAPI/TextAPI.js";
import { h as r } from "vue";
//#region src/ACarousel/ACarouselBtn/ACarouselBtn.js
var i = {
	name: "ACarouselBtn",
	props: {
		ariaDisabled: {
			type: Boolean,
			required: !1
		},
		btnAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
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
		icon: {
			type: String,
			required: !1,
			default: void 0
		},
		texts: {
			type: Object,
			required: !0
		},
		type: {
			type: String,
			required: !0,
			validator: (e) => ["previous", "next"].includes(e)
		}
	},
	emits: ["toSlide"],
	setup(e) {
		let { btnClass: r } = t(e), { btnTitle: i } = n(e);
		return {
			btnClass: r,
			btnTitle: i
		};
	},
	render() {
		return r(e, {
			class: ["a_carousel__arrow", this.btnClass],
			"aria-disabled": this.ariaDisabled,
			disabled: this.disabled,
			extra: this.extra,
			iconLeft: this.icon,
			title: this.btnTitle,
			textScreenReader: this.btnTitle,
			type: "button",
			onClick: () => this.$emit("toSlide"),
			...this.btnAttributes
		});
	}
};
//#endregion
export { i as default };
