import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import t from "./compositionAPI/SaturationAPI.js";
import { h as n } from "vue";
//#region src/ui/AColorPicker/AColorPickerSaturation/AColorPickerSaturation.js
var r = {
	name: "AColorPickerSaturation",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		brightness: {
			type: Number,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		hue: {
			type: Number,
			required: !0
		},
		id: {
			type: String,
			required: !0
		},
		saturation: {
			type: Number,
			required: !0
		},
		thumbColor: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	emits: ["change"],
	setup(e, n) {
		let { areaRef: r, areaStyle: i, onKeydown: a, onPointerDown: o, thumbRef: s, thumbStyle: c } = t(e, n);
		return {
			areaRef: r,
			areaStyle: i,
			onKeydown: a,
			onPointerDown: o,
			thumbRef: s,
			thumbStyle: c
		};
	},
	render() {
		return n("div", {
			ref: "areaRef",
			class: "a_color_picker_saturation",
			style: this.areaStyle,
			onPointerdown: this.onPointerDown
		}, [n("div", {
			ref: "thumbRef",
			id: this.id,
			class: "a_color_picker_saturation__thumb",
			style: {
				...this.thumbStyle,
				"--a_color_picker_thumb_color": this.thumbColor
			},
			role: "slider",
			tabindex: this.disabled ? -1 : 0,
			"aria-label": e({
				placeholder: "_A_COLOR_PICKER_SATURATION_",
				alwaysTranslate: this.alwaysTranslate
			}),
			"aria-valuemin": 0,
			"aria-valuemax": 100,
			"aria-valuenow": this.saturation,
			"aria-valuetext": e({
				placeholder: "_A_COLOR_PICKER_SATURATION_VALUE_{{saturation}}_{{brightness}}_",
				alwaysTranslate: this.alwaysTranslate,
				extra: {
					saturation: this.saturation,
					brightness: this.brightness
				}
			}),
			"aria-disabled": this.disabled ? "true" : void 0,
			onKeydown: this.onKeydown
		})]);
	}
};
//#endregion
export { r as default };
