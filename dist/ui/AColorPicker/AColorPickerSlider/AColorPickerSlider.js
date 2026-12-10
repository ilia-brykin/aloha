import e from "./compositionAPI/SliderAPI.js";
import { getTranslatedText as t } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { h as n } from "vue";
// src/ui/AColorPicker/AColorPickerSlider/AColorPickerSlider.js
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
	setup(t, n) {
		let { onKeydown: r, onPointerDown: i, thumbRef: a, thumbStyle: o, trackRef: s } = e(t, n);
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
			"aria-label": t({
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
export { r as default };
