import e from "../../AButton/AButton.js";
import t from "./AColorPickerSaturation/AColorPickerSaturation.js";
import n from "./AColorPickerSlider/AColorPickerSlider.js";
import r from "../AErrorsText/AErrorsText.js";
import i from "../AFormElementBtnClear/AFormElementBtnClear.js";
import a from "../AFormHelpText/AFormHelpText.js";
import o from "../AFormLabelDescription/AFormLabelDescription.js";
import s from "../AFormReadonly/AFormReadonly.js";
import c from "../../AIcon/AIcon.js";
import l from "../AInput/AInput.js";
import u from "../ALabel/ALabel.js";
import d from "../../ATranslation/ATranslation.js";
import f from "./compositionAPI/ClearAPI.js";
import p from "./compositionAPI/ColorStateAPI.js";
import m from "./compositionAPI/ConfirmAPI.js";
import ee from "./compositionAPI/FormatAPI.js";
import te from "./compositionAPI/IdAPI.js";
import ne from "./compositionAPI/InputAPI.js";
import h from "./compositionAPI/PopoverAPI.js";
import g from "./compositionAPI/PredefineAPI.js";
import _ from "./compositionAPI/ToggleClassAPI.js";
import v from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import y from "../compositionApi/UiAPI.js";
import b from "../compositionApi/UiClearButtonAPI.js";
import x from "../compositionApi/UiDisabledAPI.js";
import S from "../compositionApi/UiStyleHideAPI.js";
import { getFloatingProps as C } from "../../compositionAPI/AFloatingAPI.js";
import { COLOR_FORMATS as w } from "./utils/colorUtils.js";
import { Teleport as T, h as E } from "vue";
import { isArray as D, uniqueId as O } from "lodash-es";
// src/ui/AColorPicker/AColorPicker.js
var k = "linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)", A = {
	name: "AColorPicker",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		clearButtonClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		colorFormats: {
			type: [String, Array],
			required: !1,
			default: "hex",
			validator: (e) => (D(e) ? e : [e]).every((e) => w.indexOf(e) !== -1)
		},
		dependencies: {
			type: [Array, Object],
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		errorIcon: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		errors: {
			type: [String, Array],
			required: !1,
			default: void 0
		},
		errorsClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		hideHelpTextWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		helpText: {
			type: String,
			required: !1,
			default: void 0
		},
		htmlId: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => O("a_color_picker_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		isClearButton: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isHide: {
			type: Boolean,
			required: !1
		},
		isLabelFloat: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		labelPosition: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => [
				"float",
				"inset",
				"top"
			].indexOf(e) !== -1
		},
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
		},
		label: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		labelClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		hideLabelDescriptionWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		labelDescription: {
			type: String,
			required: !1,
			default: void 0
		},
		labelScreenReader: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelUndefined: {
			type: [
				String,
				Number,
				Object,
				Array,
				Boolean
			],
			required: !1,
			default: void 0
		},
		modelValue: {
			type: String,
			required: !1,
			default: void 0
		},
		panelDefaultColor: {
			type: String,
			required: !1,
			default: "#ff0000"
		},
		...C({
			componentName: "AColorPicker",
			floatingOffset: 4,
			floatingShift: {
				use: !0,
				limiter: !0,
				padding: 8
			}
		}),
		predefine: {
			type: Array,
			required: !1,
			default: () => []
		},
		readonly: {
			type: Boolean,
			required: !1
		},
		readonlyDefault: {
			type: String,
			required: !1,
			default: ""
		},
		readonlyValueParentClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		showAlpha: {
			type: Boolean,
			required: !1
		},
		type: {
			type: String,
			required: !1,
			default: "colorPicker"
		}
	},
	emits: [
		"blur",
		"close",
		"focus",
		"open",
		"update:modelValue"
	],
	setup(e, t) {
		let { disabledAttribut: n } = x(e), { attributesToExcludeFromRender: r } = v(e), { componentStyleHide: i } = S(e), { currentFormat: a, isFormatSwitch: o, nextFormat: s, setFormatFromModel: c, switchFormat: l } = ee(e), { alphaBackground: u, alphaPercent: d, cssColorLocal: C, cssColorOpaqueLocal: w, hsva: T, hueCssColor: E, modelCssColor: D, modelTextColor: O, rgbaLocal: k, setAlphaPercent: A, setColor: j, setColorFromModel: M, setHue: N, setSaturationBrightness: P, valueLocal: F } = p(e, { currentFormat: a }), { ariaDescribedbyLocal: I, changeModel: L, errorsId: R, helpTextId: z, htmlIdLocal: B, isErrors: V, isModel: H, labelDescriptionId: U, onBlur: W, onFocus: G, isLabelFloatLocal: K, isLabelInset: q } = y(e, t), { closePopover: re, isOpen: J, isPositioned: Y, onPopupKeydown: X, onToggleKeydown: ie, popupId: ae, popupRef: oe, toggleRef: Z, togglePopover: se } = h(e, t, {
			htmlIdLocal: B,
			setColorFromModel: () => {
				c(), M();
			}
		}), { applyInput: Q, inputErrors: ce, inputText: le, onInputChange: ue, onInputKeydown: de } = ne({
			setColor: j,
			valueLocal: F
		}), { clearColor: fe, confirmColor: pe, onFooterMousedown: me } = m(e, {
			applyInput: Q,
			changeModel: L,
			closePopover: re,
			valueLocal: F
		}), { predefineLocal: he, selectPredefine: ge } = g(e, {
			rgbaLocal: k,
			setColor: j
		}), { isClearButtonLocal: $ } = b(e, { isModel: H }), { hasErrorIcon: _e, toggleClassBtns: ve } = _(e, {
			isClearButtonLocal: $,
			isErrors: V
		}), { labelId: ye, valueId: be } = te({ htmlIdLocal: B }), { clearModelFromToggle: xe } = f(e, {
			changeModel: L,
			toggleRef: Z
		});
		return {
			isLabelFloatLocal: K,
			isLabelInset: q,
			alphaBackground: u,
			alphaPercent: d,
			applyInput: Q,
			ariaDescribedbyLocal: I,
			attributesToExcludeFromRender: r,
			clearColor: fe,
			clearModelFromToggle: xe,
			componentStyleHide: i,
			confirmColor: pe,
			onFooterMousedown: me,
			cssColorLocal: C,
			cssColorOpaqueLocal: w,
			currentFormat: a,
			disabledAttribut: n,
			errorsId: R,
			hasErrorIcon: _e,
			helpTextId: z,
			hsva: T,
			htmlIdLocal: B,
			hueCssColor: E,
			inputErrors: ce,
			inputText: le,
			isClearButtonLocal: $,
			isErrors: V,
			isFormatSwitch: o,
			isModel: H,
			isOpen: J,
			isPositioned: Y,
			labelDescriptionId: U,
			labelId: ye,
			modelCssColor: D,
			modelTextColor: O,
			nextFormat: s,
			onBlur: W,
			onFocus: G,
			onInputChange: ue,
			onInputKeydown: de,
			onPopupKeydown: X,
			onToggleKeydown: ie,
			popupId: ae,
			popupRef: oe,
			predefineLocal: he,
			selectPredefine: ge,
			setAlphaPercent: A,
			setHue: N,
			setSaturationBrightness: P,
			switchFormat: l,
			toggleClassBtns: ve,
			togglePopover: se,
			toggleRef: Z,
			valueId: be,
			valueLocal: F
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return E(s, {
			...this.$attrs,
			valueParentClass: this.readonlyValueParentClass,
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			excludeRenderAttributes: this.excludeRenderAttributes,
			extra: this.extra,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			label: this.label,
			labelClass: this.labelClass,
			labelScreenReader: this.labelScreenReader,
			modelValue: void 0,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide,
			type: this.type
		}, this.isModel ? () => [E("span", { class: "a_color_picker__readonly" }, [E("span", {
			class: "a_color_picker__swatch",
			style: { "--a_color_picker_color": this.modelCssColor },
			"aria-hidden": !0
		}), E("span", {}, this.modelValue)])] : "");
		let f = !!(this.label || this.labelScreenReader);
		return E("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [E("div", {
			class: ["a_form_element__parent a_color_picker", {
				a_form_element__parent_float: this.isLabelFloatLocal,
				a_form_element__parent_inset: this.isLabelInset,
				a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
				a_form_element__parent_not_empty: this.isModel,
				a_color_picker_has_color: this.isModel
			}],
			style: this.isModel ? {
				"--a_color_picker_color": this.modelCssColor,
				"--a_color_picker_text_color": this.modelTextColor
			} : void 0
		}, [
			f ? E(u, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				isError: this.isErrors,
				isLabelFloat: this.isLabelFloatLocal,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required,
				type: this.type
			}) : "",
			E(o, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			E("div", { class: "a_form_element" }, [
				this.hasErrorIcon ? E(c, {
					icon: this.errorIcon,
					class: "a_input__icon_error"
				}) : "",
				E("button", {
					ref: "toggleRef",
					id: this.htmlIdLocal,
					type: "button",
					class: [
						"a_form_control a_color_picker__toggle",
						this.toggleClassBtns,
						{
							a_form_control_invalid: this.isErrors,
							a_color_picker__toggle_empty: !this.isModel,
							a_color_picker__toggle_open: this.isOpen
						}
					],
					disabled: this.disabledAttribut,
					"aria-haspopup": "dialog",
					"aria-expanded": this.isOpen ? "true" : "false",
					"aria-controls": this.isOpen ? this.popupId : void 0,
					"aria-labelledby": f ? `${this.labelId} ${this.valueId}` : void 0,
					"aria-describedby": this.ariaDescribedbyLocal,
					"aria-invalid": this.isErrors ? "true" : void 0,
					onClick: this.togglePopover,
					onKeydown: this.onToggleKeydown,
					onFocus: this.onFocus,
					onBlur: this.onBlur
				}, [this.isModel ? E("span", {
					id: this.valueId,
					class: "a_color_picker__toggle__value"
				}, this.modelValue) : E(d, {
					id: this.valueId,
					alwaysTranslate: this.alwaysTranslate,
					class: ["a_color_picker__toggle__empty", { a_sr_only: this.isLabelFloatLocal && f }],
					tag: "span",
					text: "_A_COLOR_PICKER_EMPTY_"
				})]),
				this.isClearButtonLocal ? E("div", { class: "a_form_control__actions" }, [E(i, {
					alwaysTranslate: this.alwaysTranslate,
					disabled: this.disabled,
					class: this.clearButtonClass,
					onClear: this.clearModelFromToggle
				})]) : ""
			]),
			E(a, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && E(r, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		]), E(T, { to: "body" }, [this.isOpen ? E("div", {
			ref: "popupRef",
			id: this.popupId,
			class: ["a_color_picker__popup", { a_color_picker__popup_positioning: !this.isPositioned }],
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": f ? this.labelId : void 0,
			onKeydown: this.onPopupKeydown
		}, [
			f ? "" : E(d, {
				alwaysTranslate: this.alwaysTranslate,
				class: "a_sr_only",
				tag: "h2",
				text: "_A_COLOR_PICKER_DIALOG_"
			}),
			E(t, {
				id: `${this.htmlIdLocal}_saturation`,
				alwaysTranslate: this.alwaysTranslate,
				brightness: this.hsva.v,
				hue: this.hsva.h,
				saturation: this.hsva.s,
				thumbColor: this.cssColorOpaqueLocal,
				onChange: this.setSaturationBrightness
			}),
			E("div", { class: "a_color_picker__controls" }, [E("div", { class: "a_color_picker__sliders" }, [E(n, {
				id: `${this.htmlIdLocal}_hue`,
				alwaysTranslate: this.alwaysTranslate,
				background: k,
				class: "a_color_picker_slider_hue",
				label: "_A_COLOR_PICKER_HUE_",
				largeStep: 15,
				max: 360,
				modelValue: this.hsva.h,
				thumbColor: this.hueCssColor,
				valueText: `${this.hsva.h}°`,
				"onUpdate:modelValue": this.setHue
			}), this.showAlpha ? E(n, {
				id: `${this.htmlIdLocal}_alpha`,
				alwaysTranslate: this.alwaysTranslate,
				background: this.alphaBackground,
				class: "a_color_picker_slider_alpha",
				label: "_A_COLOR_PICKER_ALPHA_",
				max: 100,
				modelValue: this.alphaPercent,
				thumbColor: this.cssColorLocal,
				valueText: `${this.alphaPercent} %`,
				"onUpdate:modelValue": this.setAlphaPercent
			}) : ""]), E("span", {
				class: "a_color_picker__swatch a_color_picker__preview",
				style: { "--a_color_picker_color": this.cssColorLocal },
				"aria-hidden": !0
			})]),
			E("div", { class: "a_color_picker__value" }, [E(l, {
				id: `${this.htmlIdLocal}_input`,
				alwaysTranslate: this.alwaysTranslate,
				class: "a_color_picker__input",
				errors: this.inputErrors,
				inputAttributes: {
					autocomplete: "off",
					spellcheck: "false",
					onKeydown: this.onInputKeydown
				},
				extra: { format: this.currentFormat.toUpperCase() },
				isClearButton: !1,
				label: "_A_COLOR_PICKER_INPUT_{{format}}_",
				modelValue: this.inputText,
				change: this.onInputChange,
				onBlur: this.applyInput
			}), this.isFormatSwitch ? E(e, {
				alwaysTranslate: this.alwaysTranslate,
				"aria-label": "_A_COLOR_PICKER_FORMAT_SWITCH_{{format}}_{{next}}_",
				extra: {
					format: this.currentFormat.toUpperCase(),
					next: this.nextFormat.toUpperCase()
				},
				class: "a_btn a_btn_outline_secondary a_btn_small a_color_picker__format",
				text: this.currentFormat.toUpperCase(),
				title: "_A_COLOR_PICKER_FORMAT_SWITCH_{{format}}_{{next}}_",
				type: "button",
				onClick: this.switchFormat,
				onMousedown: this.onFooterMousedown
			}) : ""]),
			this.predefineLocal.length ? E("div", {
				class: "a_color_picker__predefine",
				role: "group",
				"aria-label": void 0,
				"aria-labelledby": `${this.htmlIdLocal}_predefine_label`
			}, [E(d, {
				id: `${this.htmlIdLocal}_predefine_label`,
				alwaysTranslate: this.alwaysTranslate,
				class: "a_sr_only",
				tag: "span",
				text: "_A_COLOR_PICKER_PREDEFINE_"
			}), this.predefineLocal.map((e) => E("button", {
				key: e.value,
				type: "button",
				class: ["a_color_picker__predefine__item", { a_color_picker__predefine__item_selected: e.isSelected }],
				style: { "--a_color_picker_color": e.cssColor },
				title: e.value,
				"aria-label": e.value,
				"aria-pressed": e.isSelected ? "true" : "false",
				onClick: () => this.selectPredefine(e)
			}))]) : "",
			E("div", { class: "a_color_picker__footer" }, [E(e, {
				alwaysTranslate: this.alwaysTranslate,
				class: "a_btn a_btn_link a_btn_small",
				text: "_A_COLOR_PICKER_CLEAR_",
				type: "button",
				onClick: this.clearColor,
				onMousedown: this.onFooterMousedown
			}), E(e, {
				alwaysTranslate: this.alwaysTranslate,
				class: "a_btn a_btn_primary a_btn_small",
				text: "_A_COLOR_PICKER_CONFIRM_",
				type: "button",
				onClick: this.confirmColor,
				onMousedown: this.onFooterMousedown
			})])
		]) : ""])]);
	}
};
export { A as default };
