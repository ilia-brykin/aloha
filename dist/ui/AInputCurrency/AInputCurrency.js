import e from "../../directives/ASafeHtml.js";
import t from "../../AIcon/AIcon.js";
import n from "../../ATranslation/compositionAPI/PlaceholderAPI.js";
import { getPropDefault as r } from "../../plugins/AComponentsPlugin.js";
import i from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import a from "../../AElement/AElement.js";
import o from "../AErrorsText/AErrorsText.js";
import s from "../AFormHelpText/AFormHelpText.js";
import c from "../AFormLabelDescription/AFormLabelDescription.js";
import l from "../ALabel/ALabel.js";
import u from "../AFormReadonly/AFormReadonly.js";
import d from "../AFormElementBtnClear/AFormElementBtnClear.js";
import f from "../compositionApi/UiAPI.js";
import p from "../compositionApi/UiClearButtonAPI.js";
import m from "../compositionApi/UiStyleHideAPI.js";
import h from "./compositionAPI/IncreaseDecreaseAPI.js";
import g from "./compositionAPI/InputEventsAPI.js";
import _ from "./compositionAPI/ModelAPI.js";
import v from "./compositionAPI/UtilsAPI.js";
import y from "./compositionAPI/VerifyAPI.js";
import b from "./compositionAPI/WidthAPI.js";
import { computed as x, h as S, toRef as C, watch as w, withDirectives as T } from "vue";
import { uniqueId as E } from "lodash-es";
//#region src/ui/AInputCurrency/AInputCurrency.js
var D = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-dash\" viewBox=\"0 0 16 16\">\n  <path d=\"M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8\"/>\n</svg>", O = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-plus\" viewBox=\"0 0 16 16\">\n  <path d=\"M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4\"/>\n</svg>", k = {
	name: "AInputCurrency",
	inheritAttrs: !1,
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
		controlsType: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "controlsType",
				defaultValue: "none"
			}),
			validator: (e) => [
				"plus-minus",
				"arrows",
				"none"
			].indexOf(e) !== -1
		},
		currencySymbol: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "currencySymbol",
				defaultValue: "€"
			})
		},
		currencySymbolPosition: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "currencySymbolPosition",
				defaultValue: "right"
			}),
			validator: (e) => ["right", "left"].indexOf(e) !== -1
		},
		decimalDivider: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "decimalDivider",
				defaultValue: ","
			}),
			validator: (e, t) => {
				let n = t?.thousandDivider;
				return n ? [".", ","].indexOf(e) !== -1 && e !== n : [".", ","].indexOf(e) !== -1;
			}
		},
		decimalPartLength: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "decimalPartLength",
				defaultValue: 2
			}),
			validator: (e) => e >= 0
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
		errors: {
			type: [String, Array],
			required: !1,
			default: void 0
		},
		errorIcon: {
			type: [String, Object],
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
		iconPrepend: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "iconPrepend"
			})
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => E("a_input_currency_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		inputAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		inputClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		inputWidth: {
			type: [String, Number],
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "inputWidth",
				defaultValue: 200
			})
		},
		integerPartMaxLength: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "integerPartMaxLength",
				defaultValue: 15
			}),
			validator: (e) => e > 0 && e <= 15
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
		max: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "max",
				defaultValue: 999999999999999
			}),
			validator: (e) => e <= 999999999999999
		},
		min: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "min"
			})
		},
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelType: {
			type: String,
			required: !1,
			default: "number",
			validator: (e) => ["number", "string"].indexOf(e) !== -1
		},
		modelUndefined: {
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "modelUndefined"
			})
		},
		skipRequiredModelInit: {
			type: Boolean,
			required: !1
		},
		modelValue: {
			type: [String, Number],
			required: !1
		},
		placeholder: {
			type: [
				String,
				Number,
				Object
			],
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "placeholder"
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
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		step: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "step",
				defaultValue: 1
			}),
			validator: (e) => e > 0
		},
		thousandDivider: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "AInputCurrency",
				propName: "thousandDivider",
				defaultValue: "."
			}),
			validator: (e, t) => {
				if (e === "") return !0;
				let n = t?.decimalDivider;
				return n ? [
					".",
					",",
					" "
				].indexOf(e) !== -1 && e !== n : [
					".",
					",",
					" "
				].indexOf(e) !== -1;
			}
		},
		validationOnChange: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: [
		"update:modelValue",
		"focus",
		"blur"
	],
	setup(e, t) {
		let r = C(e, "modelValue"), a = C(e, "errorIcon"), { attributesToExcludeFromRender: o } = i(e), { componentStyleHide: s } = m(e), { adjustFloatPartAndDivider: c, getCleanIntValue: l, normalizeValueFromModel: u } = v(e), { ariaDescribedbyLocal: d, changeModel: S, errorsId: T, helpTextId: E, htmlIdLocal: D, isErrors: O, isModel: k, labelDescriptionId: A, onBlur: j, onFocus: M, isLabelFloatLocal: N, isLabelInset: P } = f(e, t), { isClearButtonLocal: F } = p(e, { isModel: k }), { placeholderAttributes: I } = n(e), { inputWidthStyleValue: L } = b(e), { ensurePrecision: R } = y(e), { clearModel: z, displayValue: B, displayValueReadonly: V, initLocalVars: H, isInternalChange: U, localModel: W, modelNumber: G, modelUndefinedLocal: K, setCurrentValue: q } = _(e, {
			adjustFloatPartAndDivider: c,
			changeModel: S
		}), { increase: J, decrease: Y } = h(e, {
			adjustFloatPartAndDivider: c,
			ensurePrecision: R,
			setCurrentValue: q,
			modelNumber: G
		}), { handleInput: X, handleKeydown: Z, handlePaste: Q, initFirstCheck: $, inputRef: ee, onBlurNumber: te, onFocusNumber: ne } = g(e, {
			adjustFloatPartAndDivider: c,
			decrease: Y,
			displayValue: B,
			getCleanIntValue: l,
			increase: J,
			modelNumber: G,
			modelUndefinedLocal: K,
			normalizeValueFromModel: u,
			onBlur: j,
			onFocus: M,
			setCurrentValue: q
		});
		return H(), $(), w(r, (e) => {
			let t = e === W.value;
			(!U.value || !t) && (W.value = e, X(null, {
				value: e,
				updateOutside: !0,
				triggerDetails: "modelChange"
			})), U.value = !1;
		}), {
			isLabelFloatLocal: N,
			isLabelInset: P,
			ariaDescribedbyLocal: d,
			attributesToExcludeFromRender: o,
			clearModel: z,
			componentStyleHide: s,
			decrease: Y,
			displayValue: B,
			displayValueReadonly: V,
			errorsId: T,
			hasErrorIcon: x(() => !!(O.value && a.value)),
			handleInput: X,
			handleKeydown: Z,
			handlePaste: Q,
			helpTextId: E,
			htmlIdLocal: D,
			increase: J,
			inputRef: ee,
			inputWidthStyleValue: L,
			isClearButtonLocal: F,
			isErrors: O,
			isModel: k,
			labelDescriptionId: A,
			onBlurNumber: te,
			onFocusNumber: ne,
			placeholderAttributes: I
		};
	},
	render() {
		return this.isRender ? this.readonly ? S(u, {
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
			modelValue: this.displayValueReadonly,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide,
			type: "currency"
		}) : S("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			type: void 0,
			...this.attributesToExcludeFromRender
		}, [S("div", { class: "a_form_element__container" }, [S("div", { class: ["a_form_element__parent", {
			a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
			a_form_element__parent_float: this.isLabelFloatLocal,
			a_form_element__parent_inset: this.isLabelInset,
			a_form_element__parent_not_empty: this.isModel,
			a_form_element__parent_float_has_icon_prepend: this.iconPrepend,
			a_form_element__parent_float_has_two_icons_prepend: this.iconPrepend && this.hasErrorIcon,
			a_form_element__parent_invalid: this.isErrors
		}] }, [
			(this.label || this.labelScreenReader) && !this.isLabelFloatLocal ? S(l, {
				id: this.htmlIdLocal,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal,
				isError: this.isErrors,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required,
				type: "text"
			}) : "",
			S(c, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			S("div", { class: ["a_form_element_number", { a_form_element_number_controls: this.controlsType && this.controlsType !== "none" }] }, [
				this.currencySymbol && this.currencySymbolPosition === "left" && S("span", { class: "a_form_element_number__currency_symbol" }, this.currencySymbol),
				S("div", {
					class: "a_form_element",
					style: { ...this.inputWidthStyleValue }
				}, [
					(this.label || this.labelScreenReader) && this.isLabelFloatLocal ? S(l, {
						id: this.htmlIdLocal,
						extra: this.extra,
						isLabelFloat: this.isLabelFloatLocal,
						isError: this.isErrors,
						label: this.label,
						labelClass: this.labelClass,
						labelScreenReader: this.labelScreenReader,
						required: this.required,
						type: "text"
					}) : "",
					this.iconPrepend && S(t, {
						icon: this.iconPrepend,
						class: "a_input__icon_prepend"
					}),
					this.hasErrorIcon && S(t, {
						icon: this.errorIcon,
						class: "a_input__icon_error"
					}),
					S("input", {
						ref: "inputRef",
						id: this.htmlIdLocal,
						autocomplete: this.autocomplete,
						value: this.displayValue,
						type: "text",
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
						...this.placeholderAttributes,
						...this.inputAttributes,
						onInput: this.handleInput,
						onKeydown: this.handleKeydown,
						onFocus: this.onFocusNumber,
						onBlur: this.onBlurNumber,
						onPaste: this.handlePaste
					}),
					this.isClearButtonLocal ? S("div", { class: "a_form_control__actions" }, [S(d, {
						alwaysTranslate: this.alwaysTranslate,
						disabled: !1,
						class: this.clearButtonClass,
						onClear: this.clearModel
					})]) : ""
				]),
				this.controlsType === "plus-minus" && S("div", { class: "a_btn_group" }, [S(a, {
					class: "a_btn a_btn_outline_secondary",
					iconLeft: D,
					tabindex: -1,
					disabled: this.disabled,
					title: "_A_INPUT_CURRENCY_BTN_DECREASE_",
					textScreenReader: "_A_INPUT_CURRENCY_BTN_DECREASE_",
					type: "button",
					onClick: this.decrease
				}), S(a, {
					class: "a_btn a_btn_outline_secondary",
					iconLeft: O,
					tabindex: -1,
					disabled: this.disabled,
					title: "_A_INPUT_CURRENCY_BTN_INCREASE_",
					textScreenReader: "_A_INPUT_CURRENCY_BTN_INCREASE_",
					type: "button",
					onClick: this.increase
				})]),
				this.currencySymbol && this.currencySymbolPosition === "right" && T(S("div", { class: "a_form_element_number__currency_symbol" }), [[e, this.currencySymbol]])
			]),
			S(s, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && S(o, {
				id: this.errorsId,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])])]) : null;
	}
};
//#endregion
export { k as default };
