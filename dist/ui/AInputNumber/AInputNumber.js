import e from "../../AElement/AElement.js";
import t from "../AErrorsText/AErrorsText.js";
import n from "../AFormElementBtnClear/AFormElementBtnClear.js";
import r from "../AFormHelpText/AFormHelpText.js";
import i from "../AFormLabelDescription/AFormLabelDescription.js";
import a from "../AFormReadonly/AFormReadonly.js";
import o from "../../AIcon/AIcon.js";
import s from "../ALabel/ALabel.js";
import c from "./compositionAPI/IncreaseDecreaseAPI.js";
import l from "./compositionAPI/InputEventsAPI.js";
import u from "./compositionAPI/MinAPI.js";
import d from "./compositionAPI/ModelAPI.js";
import f from "./compositionAPI/NumberAttributesAPI.js";
import p from "../../ATranslation/compositionAPI/PlaceholderAPI.js";
import m from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import h from "../compositionApi/UiAPI.js";
import g from "../compositionApi/UiClearButtonAPI.js";
import _ from "../compositionApi/UiInputAutofillAPI.js";
import v from "../compositionApi/UiStyleHideAPI.js";
import y from "./compositionAPI/VerifyAPI.js";
import b from "./compositionAPI/WidthAPI.js";
import x from "../mixins/UiMixinProps.js";
import { getPropDefault as S } from "../../plugins/AComponentsPlugin.js";
import { computed as C, h as w, ref as ee, toRef as T, watch as E } from "vue";
import { isNumber as D } from "lodash-es";
// src/ui/AInputNumber/AInputNumber.js
var O = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-dash\" viewBox=\"0 0 16 16\">\n  <path d=\"M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8\"/>\n</svg>", k = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-plus\" viewBox=\"0 0 16 16\">\n  <path d=\"M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4\"/>\n</svg>", A = {
	name: "AInputNumber",
	inheritAttrs: !1,
	mixins: [x],
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		autocomplete: {
			type: String,
			required: !1,
			default: void 0
		},
		clearButtonClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		controlsType: {
			type: String,
			required: !1,
			default: () => S({
				componentName: "AInputNumber",
				propName: "controlsType",
				defaultValue: "plus-minus"
			}),
			validator: (e) => [
				"plus-minus",
				"arrows",
				"none"
			].indexOf(e) !== -1
		},
		eAllowed: {
			type: Boolean,
			required: !1,
			default: () => S({
				componentName: "AInputNumber",
				propName: "eAllowed",
				defaultValue: !1
			})
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		errorIcon: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		iconPrepend: {
			type: String,
			required: !1,
			default: () => S({
				componentName: "AInputNumber",
				propName: "iconPrepend"
			})
		},
		inputWidth: {
			type: [String, Number],
			required: !1,
			default: () => S({
				componentName: "AInputNumber",
				propName: "inputWidth",
				defaultValue: 200
			})
		},
		isClearButton: {
			type: Boolean,
			required: !1,
			default: !0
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
		labelScreenReader: {
			type: String,
			required: !1,
			default: void 0
		},
		max: {
			type: Number,
			required: !1,
			default: () => S({
				componentName: "AInputNumber",
				propName: "max"
			})
		},
		min: {
			type: Number,
			required: !1,
			default: () => S({
				componentName: "AInputNumber",
				propName: "min"
			})
		},
		modelUndefined: {
			required: !1,
			default: () => S({
				componentName: "AInputNumber",
				propName: "modelUndefined"
			})
		},
		placeholder: {
			type: [
				String,
				Number,
				Object
			],
			required: !1,
			default: () => S({
				componentName: "AInputNumber",
				propName: "placeholder"
			})
		},
		precision: {
			type: Number,
			validator: (e) => e >= 0 && e === Number.parseInt(`${e}`, 10),
			default: () => S({
				componentName: "AInputNumber",
				propName: "precision"
			})
		},
		readonly: {
			type: Boolean,
			required: !1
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
		readonlyDefault: {
			type: String,
			required: !1,
			default: ""
		},
		step: {
			type: Number,
			required: !1,
			default: () => S({
				componentName: "AInputNumber",
				propName: "step",
				defaultValue: 1
			})
		},
		stepStrictly: {
			type: Boolean,
			required: !1,
			default: () => S({
				componentName: "AInputNumber",
				propName: "stepStrictly"
			})
		},
		type: {
			type: String,
			required: !1,
			default: () => S({
				componentName: "AInputNumber",
				propName: "type",
				defaultValue: "number"
			}),
			validator: (e) => [
				"number",
				"integerNonNegative",
				"integerPositive",
				"integer"
			].indexOf(e) !== -1
		}
	},
	setup(e, t) {
		let { attributesToExcludeFromRender: n } = m(e), { componentStyleHide: r } = v(e), { ariaDescribedbyLocal: i, changeModel: a, clearModel: o, errorsId: s, helpTextId: x, htmlIdLocal: S, isErrors: w, isModel: O, labelDescriptionId: k, onBlur: A, onFocus: j, isLabelFloatLocal: M, isLabelInset: N } = h(e, t), P = T(e, "errorIcon"), { isClearButtonLocal: F } = g(e, { isModel: O }), { minLocal: I } = u(e), { inputType: L, isTypeNumber: R, numberAttributes: z } = f(e), { placeholderAttributes: te } = p(e), { inputWidthStyleValue: B } = b(e), V = ee(void 0), H = T(e, "disabled"), U = (e) => {
			if (H.value) return;
			let t = e.target.value;
			a({ model: +t });
		}, { isAutofill: W } = _({ inputRef: V }), { ensurePrecision: G, verifyValue: K } = y(e, {
			changeModel: a,
			minLocal: I
		}), { currentValue: q, displayValue: J, initCurrentValue: Y, setCurrentValue: X, userInput: Z } = d(e, {
			verifyValue: K,
			changeModel: a
		}), { increase: Q, decrease: $ } = c(e, {
			currentValue: q,
			displayValue: J,
			ensurePrecision: G,
			setCurrentValue: X,
			minLocal: I
		}), { handleInput: ne, handleInputChange: re, handleKeydown: ie, onBlurNumber: ae } = l(e, {
			currentValue: q,
			decrease: $,
			displayValue: J,
			increase: Q,
			inputRef: V,
			onBlur: A,
			setCurrentValue: X,
			userInput: Z,
			isTypeNumber: R
		});
		return Y(), E(() => e.modelValue, (e) => {
			let t = K(Z.value), n = K(e, !0);
			D(t) || t && t === n || (q.value = n, Z.value = null);
		}, { immediate: !0 }), {
			isLabelFloatLocal: M,
			isLabelInset: N,
			ariaDescribedbyLocal: i,
			attributesToExcludeFromRender: n,
			clearModel: o,
			componentStyleHide: r,
			currentValue: q,
			decrease: $,
			displayValue: J,
			errorsId: s,
			hasErrorIcon: C(() => !!(w.value && P.value)),
			handleInput: ne,
			handleInputChange: re,
			handleKeydown: ie,
			helpTextId: x,
			htmlIdLocal: S,
			increase: Q,
			inputRef: V,
			inputType: L,
			inputWidthStyleValue: B,
			isAutofill: W,
			isClearButtonLocal: F,
			isErrors: w,
			isModel: O,
			labelDescriptionId: k,
			numberAttributes: z,
			onBlurNumber: ae,
			onFocus: j,
			onInput: U,
			placeholderAttributes: te,
			userInput: Z
		};
	},
	render() {
		return this.isRender ? this.readonly ? w(a, {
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
			modelValue: this.displayValue,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide,
			type: this.type
		}) : w("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [w("div", { class: "a_form_element__container" }, [w("div", { class: ["a_form_element__parent", {
			a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
			a_form_element__parent_float: this.isLabelFloatLocal,
			a_form_element__parent_inset: this.isLabelInset,
			a_form_element__parent_not_empty: this.isModel || this.isAutofill,
			a_form_element__parent_float_has_icon_prepend: this.iconPrepend,
			a_form_element__parent_float_has_two_icons_prepend: this.iconPrepend && this.hasErrorIcon,
			a_form_element__parent_invalid: this.isErrors
		}] }, [
			this.label && !this.isLabelFloatLocal && w(s, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required,
				type: this.type,
				isLabelFloat: this.isLabelFloatLocal,
				isError: this.isErrors
			}),
			w(i, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			w("div", { class: ["a_form_element_number", { a_form_element_number_controls: this.controlsType !== "none" }] }, [w("div", {
				class: "a_form_element",
				style: { ...this.inputWidthStyleValue }
			}, [
				this.label && this.isLabelFloatLocal && w(s, {
					id: this.htmlIdLocal,
					alwaysTranslate: this.alwaysTranslate,
					extra: this.extra,
					label: this.label,
					labelClass: this.labelClass,
					labelScreenReader: this.labelScreenReader,
					required: this.required,
					type: this.type,
					isLabelFloat: this.isLabelFloatLocal,
					isError: this.isErrors
				}),
				this.iconPrepend && w(o, {
					icon: this.iconPrepend,
					class: "a_input__icon_prepend"
				}),
				this.hasErrorIcon && w(o, {
					icon: this.errorIcon,
					class: "a_input__icon_error"
				}),
				w("input", {
					ref: "inputRef",
					id: this.htmlIdLocal,
					autocomplete: this.autocomplete,
					value: this.displayValue,
					type: this.inputType,
					class: [
						"a_form_control a_input a_input_number",
						this.inputClass,
						{
							a_form_element_with_one_btn: this.isClearButtonLocal,
							a_form_control_invalid: this.isErrors
						}
					],
					disabled: this.disabled,
					"aria-required": this.required,
					"aria-invalid": this.isErrors,
					"aria-describedby": this.ariaDescribedbyLocal,
					...this.numberAttributes,
					...this.placeholderAttributes,
					...this.inputAttributes,
					onInput: this.handleInput,
					onChange: this.handleInputChange,
					onKeydown: this.handleKeydown,
					onFocus: this.onFocus,
					onBlur: this.onBlurNumber
				}),
				this.isClearButtonLocal ? w("div", { class: "a_form_control__actions" }, [w(n, {
					alwaysTranslate: this.alwaysTranslate,
					disabled: this.disabled,
					class: this.clearButtonClass,
					onClear: this.clearModel
				})]) : ""
			]), this.controlsType === "plus-minus" && w("div", { class: "a_btn_group" }, [w(e, {
				alwaysTranslate: this.alwaysTranslate,
				class: "a_btn a_btn_outline_secondary",
				iconLeft: O,
				tabindex: -1,
				disabled: this.disabled,
				title: "_A_INPUT_NUMBER_BTN_DECREASE_",
				textScreenReader: "_A_INPUT_NUMBER_BTN_DECREASE_",
				type: "button",
				onClick: this.decrease
			}), w(e, {
				alwaysTranslate: this.alwaysTranslate,
				class: "a_btn a_btn_outline_secondary",
				iconLeft: k,
				tabindex: -1,
				disabled: this.disabled,
				title: "_A_INPUT_NUMBER_BTN_INCREASE_",
				textScreenReader: "_A_INPUT_NUMBER_BTN_INCREASE_",
				type: "button",
				onClick: this.increase
			})])]),
			w(r, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && w(t, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])])]) : null;
	}
};
export { A as default };
