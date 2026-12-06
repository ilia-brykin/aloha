import e from "../../AIcon/AIcon.js";
import t from "../../ATranslation/ATranslation.js";
import n from "../../const/placements.js";
import ee from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import r from "../../AButton/AButton.js";
import i from "../AErrorsText/AErrorsText.js";
import a from "../AFormHelpText/AFormHelpText.js";
import o from "../AFormLabelDescription/AFormLabelDescription.js";
import s from "../ALabel/ALabel.js";
import c from "../AFormReadonly/AFormReadonly.js";
import l from "../AFormElementBtnClear/AFormElementBtnClear.js";
import u from "../compositionApi/UiAPI.js";
import d from "../compositionApi/UiClearButtonAPI.js";
import te from "../compositionApi/UiDisabledAPI.js";
import ne from "../compositionApi/UiStyleHideAPI.js";
import f from "../AInput/AInput.js";
import { COLOR_FORMATS as p } from "./utils/colorUtils.js";
import m from "./AColorPickerSaturation/AColorPickerSaturation.js";
import h from "./AColorPickerSlider/AColorPickerSlider.js";
import g from "./compositionAPI/ClearAPI.js";
import _ from "./compositionAPI/ColorStateAPI.js";
import v from "./compositionAPI/ConfirmAPI.js";
import y from "./compositionAPI/FormatAPI.js";
import b from "./compositionAPI/IdAPI.js";
import x from "./compositionAPI/InputAPI.js";
import S from "./compositionAPI/PopoverAPI.js";
import C from "./compositionAPI/PredefineAPI.js";
import re from "./compositionAPI/ToggleClassAPI.js";
import { Teleport as w, h as T } from "vue";
import { isArray as E, uniqueId as D } from "lodash-es";
//#region src/ui/AColorPicker/AColorPicker.js
var O = "linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)", k = {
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
			validator: (e) => (E(e) ? e : [e]).every((e) => p.indexOf(e) !== -1)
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
			default: () => D("a_color_picker_")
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
		isCloseByButtonInvisibleInViewport: {
			type: Boolean,
			required: !1,
			default: !0
		},
		placement: {
			type: String,
			required: !1,
			default: "bottom-start",
			validator: (e) => n.indexOf(e) !== -1
		},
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
		let { disabledAttribut: n } = te(e), { attributesToExcludeFromRender: r } = ee(e), { componentStyleHide: i } = ne(e), { currentFormat: a, isFormatSwitch: o, nextFormat: s, setFormatFromModel: c, switchFormat: l } = y(e), { alphaBackground: f, alphaPercent: p, cssColorLocal: m, cssColorOpaqueLocal: h, hsva: w, hueCssColor: T, modelCssColor: E, modelTextColor: D, rgbaLocal: O, setAlphaPercent: k, setColor: A, setColorFromModel: j, setHue: M, setSaturationBrightness: N, valueLocal: P } = _(e, { currentFormat: a }), { ariaDescribedbyLocal: F, changeModel: I, errorsId: L, helpTextId: R, htmlIdLocal: z, isErrors: B, isModel: V, labelDescriptionId: H, onBlur: U, onFocus: W, isLabelFloatLocal: G, isLabelInset: ie } = u(e, t), { closePopover: K, isOpen: q, isPositioned: J, onPopupKeydown: Y, onToggleKeydown: ae, popupId: oe, popupRef: se, toggleRef: X, togglePopover: ce } = S(e, t, {
			htmlIdLocal: z,
			setColorFromModel: () => {
				c(), j();
			}
		}), { applyInput: Z, inputErrors: le, inputText: ue, onInputChange: de, onInputKeydown: fe } = x({
			setColor: A,
			valueLocal: P
		}), { clearColor: pe, confirmColor: me, onFooterMousedown: he } = v(e, {
			applyInput: Z,
			changeModel: I,
			closePopover: K,
			valueLocal: P
		}), { predefineLocal: ge, selectPredefine: _e } = C(e, {
			rgbaLocal: O,
			setColor: A
		}), { isClearButtonLocal: Q } = d(e, { isModel: V }), { hasErrorIcon: ve, toggleClassBtns: ye } = re(e, {
			isClearButtonLocal: Q,
			isErrors: B
		}), { labelId: $, valueId: be } = b({ htmlIdLocal: z }), { clearModelFromToggle: xe } = g(e, {
			changeModel: I,
			toggleRef: X
		});
		return {
			isLabelFloatLocal: G,
			isLabelInset: ie,
			alphaBackground: f,
			alphaPercent: p,
			applyInput: Z,
			ariaDescribedbyLocal: F,
			attributesToExcludeFromRender: r,
			clearColor: pe,
			clearModelFromToggle: xe,
			componentStyleHide: i,
			confirmColor: me,
			onFooterMousedown: he,
			cssColorLocal: m,
			cssColorOpaqueLocal: h,
			currentFormat: a,
			disabledAttribut: n,
			errorsId: L,
			hasErrorIcon: ve,
			helpTextId: R,
			hsva: w,
			htmlIdLocal: z,
			hueCssColor: T,
			inputErrors: le,
			inputText: ue,
			isClearButtonLocal: Q,
			isErrors: B,
			isFormatSwitch: o,
			isModel: V,
			isOpen: q,
			isPositioned: J,
			labelDescriptionId: H,
			labelId: $,
			modelCssColor: E,
			modelTextColor: D,
			nextFormat: s,
			onBlur: U,
			onFocus: W,
			onInputChange: de,
			onInputKeydown: fe,
			onPopupKeydown: Y,
			onToggleKeydown: ae,
			popupId: oe,
			popupRef: se,
			predefineLocal: ge,
			selectPredefine: _e,
			setAlphaPercent: k,
			setHue: M,
			setSaturationBrightness: N,
			switchFormat: l,
			toggleClassBtns: ye,
			togglePopover: ce,
			toggleRef: X,
			valueId: be,
			valueLocal: P
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return T(c, {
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
		}, this.isModel ? () => [T("span", { class: "a_color_picker__readonly" }, [T("span", {
			class: "a_color_picker__swatch",
			style: { "--a_color_picker_color": this.modelCssColor },
			"aria-hidden": !0
		}), T("span", {}, this.modelValue)])] : "");
		let n = !!(this.label || this.labelScreenReader);
		return T("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [T("div", {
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
			n ? T(s, {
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
			T(o, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			T("div", { class: "a_form_element" }, [
				this.hasErrorIcon ? T(e, {
					icon: this.errorIcon,
					class: "a_input__icon_error"
				}) : "",
				T("button", {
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
					"aria-labelledby": n ? `${this.labelId} ${this.valueId}` : void 0,
					"aria-describedby": this.ariaDescribedbyLocal,
					"aria-invalid": this.isErrors ? "true" : void 0,
					onClick: this.togglePopover,
					onKeydown: this.onToggleKeydown,
					onFocus: this.onFocus,
					onBlur: this.onBlur
				}, [this.isModel ? T("span", {
					id: this.valueId,
					class: "a_color_picker__toggle__value"
				}, this.modelValue) : T(t, {
					id: this.valueId,
					alwaysTranslate: this.alwaysTranslate,
					class: ["a_color_picker__toggle__empty", { a_sr_only: this.isLabelFloatLocal && n }],
					tag: "span",
					text: "_A_COLOR_PICKER_EMPTY_"
				})]),
				this.isClearButtonLocal ? T("div", { class: "a_form_control__actions" }, [T(l, {
					alwaysTranslate: this.alwaysTranslate,
					disabled: this.disabled,
					class: this.clearButtonClass,
					onClear: this.clearModelFromToggle
				})]) : ""
			]),
			T(a, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && T(i, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		]), T(w, { to: "body" }, [this.isOpen ? T("div", {
			ref: "popupRef",
			id: this.popupId,
			class: ["a_color_picker__popup", { a_color_picker__popup_positioning: !this.isPositioned }],
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": n ? this.labelId : void 0,
			onKeydown: this.onPopupKeydown
		}, [
			n ? "" : T(t, {
				alwaysTranslate: this.alwaysTranslate,
				class: "a_sr_only",
				tag: "h2",
				text: "_A_COLOR_PICKER_DIALOG_"
			}),
			T(m, {
				id: `${this.htmlIdLocal}_saturation`,
				alwaysTranslate: this.alwaysTranslate,
				brightness: this.hsva.v,
				hue: this.hsva.h,
				saturation: this.hsva.s,
				thumbColor: this.cssColorOpaqueLocal,
				onChange: this.setSaturationBrightness
			}),
			T("div", { class: "a_color_picker__controls" }, [T("div", { class: "a_color_picker__sliders" }, [T(h, {
				id: `${this.htmlIdLocal}_hue`,
				alwaysTranslate: this.alwaysTranslate,
				background: O,
				class: "a_color_picker_slider_hue",
				label: "_A_COLOR_PICKER_HUE_",
				largeStep: 15,
				max: 360,
				modelValue: this.hsva.h,
				thumbColor: this.hueCssColor,
				valueText: `${this.hsva.h}°`,
				"onUpdate:modelValue": this.setHue
			}), this.showAlpha ? T(h, {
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
			}) : ""]), T("span", {
				class: "a_color_picker__swatch a_color_picker__preview",
				style: { "--a_color_picker_color": this.cssColorLocal },
				"aria-hidden": !0
			})]),
			T("div", { class: "a_color_picker__value" }, [T(f, {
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
			}), this.isFormatSwitch ? T(r, {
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
			this.predefineLocal.length ? T("div", {
				class: "a_color_picker__predefine",
				role: "group",
				"aria-label": void 0,
				"aria-labelledby": `${this.htmlIdLocal}_predefine_label`
			}, [T(t, {
				id: `${this.htmlIdLocal}_predefine_label`,
				alwaysTranslate: this.alwaysTranslate,
				class: "a_sr_only",
				tag: "span",
				text: "_A_COLOR_PICKER_PREDEFINE_"
			}), this.predefineLocal.map((e) => T("button", {
				key: e.value,
				type: "button",
				class: ["a_color_picker__predefine__item", { a_color_picker__predefine__item_selected: e.isSelected }],
				style: { "--a_color_picker_color": e.cssColor },
				title: e.value,
				"aria-label": e.value,
				"aria-pressed": e.isSelected ? "true" : "false",
				onClick: () => this.selectPredefine(e)
			}))]) : "",
			T("div", { class: "a_color_picker__footer" }, [T(r, {
				alwaysTranslate: this.alwaysTranslate,
				class: "a_btn a_btn_link a_btn_small",
				text: "_A_COLOR_PICKER_CLEAR_",
				type: "button",
				onClick: this.clearColor,
				onMousedown: this.onFooterMousedown
			}), T(r, {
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
//#endregion
export { k as default };
