import e from "../../AIcon/AIcon.js";
import t from "../../ATranslation/compositionAPI/PlaceholderAPI.js";
import n from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import r from "../../AButton/AButton.js";
import i from "../AErrorsText/AErrorsText.js";
import a from "../AFormHelpText/AFormHelpText.js";
import o from "../AFormLabelDescription/AFormLabelDescription.js";
import s from "../ALabel/ALabel.js";
import c from "../AFormReadonly/AFormReadonly.js";
import l from "../AFormElementBtnClear/AFormElementBtnClear.js";
import u from "./compositionAPI/ClassAPI.js";
import d from "./compositionAPI/ColorAPI.js";
import f from "./compositionAPI/FocusAPI.js";
import p from "./compositionAPI/ModelAPI.js";
import m from "./compositionAPI/PasswordAPI.js";
import h from "./compositionAPI/ReadonlyAPI.js";
import g from "./compositionAPI/TypeAPI.js";
import _ from "../compositionApi/UiAPI.js";
import v from "../compositionApi/UiClearButtonAPI.js";
import y from "../compositionApi/UiDisabledAPI.js";
import b from "../compositionApi/UiInputAutofillAPI.js";
import x from "../compositionApi/UiStyleHideAPI.js";
import { h as S, toRef as C, watch as w } from "vue";
import { isInteger as T, uniqueId as E } from "lodash-es";
//#region src/ui/AInput/AInput.js
var D = {
	name: "AInput",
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
		iconAppend: {
			type: String,
			required: !1,
			default: void 0
		},
		iconPrepend: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => E("a_input_")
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
		maxlength: {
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
			default: ""
		},
		modelValue: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		placeholder: {
			type: [
				String,
				Number,
				Object
			],
			required: !1,
			default: void 0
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
		readonlyPasswordLength: {
			type: Number,
			required: !1,
			default: 8,
			validator: (e) => e > 0 && T(e)
		},
		readonlyPasswordSymbol: {
			type: String,
			required: !1,
			default: "*"
		},
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		showPassword: {
			type: Boolean,
			required: !1,
			default: !0
		},
		step: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		type: {
			type: String,
			required: !1,
			default: "text"
		}
	},
	emits: [
		"update:modelValue",
		"focus",
		"blur"
	],
	setup(e, r) {
		let i = C(e, "type"), { disabledAttribut: a } = y(e), { setTypeLocal: o, typeForInput: s } = g(e), { attributesToExcludeFromRender: c } = n(e), { componentStyleHide: l } = x(e), { inputRef: S, setFocusToInput: T } = f(), { ariaDescribedbyLocal: E, changeModel: D, clearModel: O, errorsId: k, helpTextId: A, htmlIdLocal: j, isErrors: M, isModel: N, labelDescriptionId: P, onBlur: F, onFocus: I, isLabelFloatLocal: L, isLabelInset: R } = _(e, r, { setFocus: T }), { isClearButtonLocal: z } = v(e, { isModel: N }), { onInput: B } = p(e, {
			changeModel: D,
			inputRef: S
		}), { iconBtnShowPassword: V, isBtnShowPasswordVisible: H, titleBtnShowPassword: U, toggleTypePassword: W } = m(e, {
			setTypeLocal: o,
			typeForInput: s
		}), { isAutofill: G } = b({ inputRef: S }), { hasErrorIcon: K, inputClassBtns: q } = u(e, {
			isErrors: M,
			isBtnShowPasswordVisible: H,
			isClearButtonLocal: z
		}), { placeholderAttributes: J } = t(e), { modelValueLocal: Y } = d(e), { modelValueReadonly: X } = h(e);
		return w(i, () => {
			o();
		}), o(), {
			isLabelFloatLocal: L,
			isLabelInset: R,
			ariaDescribedbyLocal: E,
			attributesToExcludeFromRender: c,
			clearModel: O,
			componentStyleHide: l,
			disabledAttribut: a,
			errorsId: k,
			hasErrorIcon: K,
			helpTextId: A,
			htmlIdLocal: j,
			iconBtnShowPassword: V,
			inputClassBtns: q,
			inputRef: S,
			isAutofill: G,
			isBtnShowPasswordVisible: H,
			isClearButtonLocal: z,
			isErrors: M,
			isModel: N,
			labelDescriptionId: P,
			modelValueLocal: Y,
			modelValueReadonly: X,
			onBlur: F,
			onFocus: I,
			onInput: B,
			placeholderAttributes: J,
			titleBtnShowPassword: U,
			toggleTypePassword: W,
			typeForInput: s
		};
	},
	render() {
		return this.isRender ? this.readonly ? S(c, {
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
			modelValue: this.modelValueReadonly,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide,
			type: this.type
		}) : S("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [S("div", { class: ["a_form_element__parent", {
			a_form_element__parent_float: this.isLabelFloatLocal,
			a_form_element__parent_inset: this.isLabelInset,
			a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
			a_form_element__parent_not_empty: this.isModel || this.isAutofill,
			a_form_element__parent_float_has_icon_prepend: this.iconPrepend,
			a_form_element__parent_float_has_two_icons_prepend: this.iconPrepend && this.hasErrorIcon
		}] }, [
			this.label || this.labelScreenReader ? S(s, {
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
			S(o, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			S("div", { class: "a_form_element" }, [
				this.hasErrorIcon ? S(e, {
					icon: this.errorIcon,
					class: "a_input__icon_error"
				}) : "",
				this.iconPrepend && S(e, {
					icon: this.iconPrepend,
					class: "a_input__icon_prepend"
				}),
				S("input", {
					ref: "inputRef",
					id: this.htmlIdLocal,
					key: `${this.htmlIdLocal}_${this.typeForInput}`,
					autocomplete: this.autocomplete,
					value: this.modelValueLocal,
					type: this.typeForInput,
					class: [
						"a_form_control a_input",
						this.inputClass,
						this.inputClassBtns,
						{ a_form_control_invalid: this.isErrors }
					],
					disabled: this.disabledAttribut,
					"aria-required": this.required,
					"aria-invalid": this.isErrors,
					"aria-describedby": this.ariaDescribedbyLocal,
					maxlength: this.maxlength,
					step: this.step,
					...this.placeholderAttributes,
					...this.inputAttributes,
					onInput: this.onInput,
					onFocus: this.onFocus,
					onBlur: this.onBlur
				}),
				this.iconAppend || this.isBtnShowPasswordVisible || this.isClearButtonLocal ? S("div", { class: "a_form_control__actions" }, [
					this.iconAppend ? S(e, {
						icon: this.iconAppend,
						class: "a_input__icon_append"
					}) : "",
					this.isBtnShowPasswordVisible ? S(r, {
						alwaysTranslate: this.alwaysTranslate,
						class: "a_btn a_btn_transparent_dark a_btn_small a_form_control__actions__btn",
						iconLeft: this.iconBtnShowPassword,
						type: "button",
						title: this.titleBtnShowPassword,
						textScreenReader: this.titleBtnShowPassword,
						disabled: this.disabled,
						onClick: this.toggleTypePassword
					}) : "",
					this.isClearButtonLocal ? S(l, {
						alwaysTranslate: this.alwaysTranslate,
						disabled: this.disabled,
						class: this.clearButtonClass,
						onClear: this.clearModel
					}) : ""
				]) : ""
			]),
			S(a, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && S(i, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
//#endregion
export { D as default };
