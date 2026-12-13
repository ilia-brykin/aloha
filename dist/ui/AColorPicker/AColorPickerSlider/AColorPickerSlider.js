import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import t from "./compositionAPI/SliderAPI.js";
import { h as n } from "vue";
//#region src/ui/AColorPicker/AColorPickerSlider/AColorPickerSlider.js
var r = {
	name: "AColorPickerSlider",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		background: {
			type: String,
			required: !0
		},
		class: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		id: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		largeStep: {
			type: Number,
			required: !1,
			default: 10
		},
		max: {
			type: Number,
			required: !0
		},
		min: {
			type: Number,
			required: !1,
			default: 0
		},
		modelValue: {
			type: Number,
			required: !0
		},
		step: {
			type: Number,
			required: !1,
			default: 1
		},
		thumbColor: {
			type: String,
			required: !1,
			default: void 0
		},
		valueText: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	emits: ["update:modelValue"],
	setup(e, n) {
		let { onKeydown: r, onPointerDown: i, thumbRef: a, thumbStyle: o, trackRef: s } = t(e, n);
		return {
			onKeydown: r,
			onPointerDown: i,
			thumbRef: a,
			thumbStyle: o,
			trackRef: s
		};
	},
	render() {
		return n("div", {
			ref: "trackRef",
			class: ["a_color_picker_slider", this.class],
			style: { "--a_color_picker_slider_bg": this.background },
			onPointerdown: this.onPointerDown
		}, [n("div", {
			ref: "thumbRef",
			id: this.id,
			class: "a_color_picker_slider__thumb",
			style: {
				...this.thumbStyle,
				"--a_color_picker_thumb_color": this.thumbColor
			},
			role: "slider",
			tabindex: this.disabled ? -1 : 0,
			"aria-label": e({
				placeholder: this.label,
				alwaysTranslate: this.alwaysTranslate
			}),
			"aria-valuemin": this.min,
			"aria-valuemax": this.max,
			"aria-valuenow": Math.round(this.modelValue),
			"aria-valuetext": this.valueText,
			"aria-orientation": "horizontal",
			"aria-disabled": this.disabled ? "true" : void 0,
			onKeydown: this.onKeydown
		})]);
	}
};
//#endregion
export { r as default };
