import e from "../AErrorsText/AErrorsText.js";
import t from "../AFormElementBtnClear/AFormElementBtnClear.js";
import n from "../AFormHelpText/AFormHelpText.js";
import r from "../AFormLabelDescription/AFormLabelDescription.js";
import i from "../AFormReadonly/AFormReadonly.js";
import a from "../../AIcon/AIcon.js";
import o from "../ALabel/ALabel.js";
import s from "./compositionAPI/AutosizeAPI.js";
import c from "./compositionAPI/ModelAPI.js";
import l from "../../ATranslation/compositionAPI/PlaceholderAPI.js";
import u from "./compositionAPI/ResizeClass.js";
import d from "./compositionAPI/RowsAPI.js";
import f from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import p from "../compositionApi/UiAPI.js";
import m from "../compositionApi/UiClearButtonAPI.js";
import h from "../compositionApi/UiDisabledAPI.js";
import g from "../compositionApi/UiStyleHideAPI.js";
import { computed as _, h as v, onBeforeUnmount as y, onMounted as b } from "vue";
import { uniqueId as x } from "lodash-es";
// src/ui/ATextarea/ATextarea.js
var S = {
	name: "ATextarea",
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
			required: !1
		},
		htmlId: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => x("a_textarea_")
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
		isScalable: {
			type: Boolean,
			required: !1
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
			required: !1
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
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		resize: {
			type: String,
			required: !1,
			default: "v",
			validator: (e) => [
				"v",
				"h",
				"none",
				"auto"
			].indexOf(e) !== -1
		},
		rows: {
			type: [String, Number],
			required: !1,
			default: void 0
		}
	},
	emits: [
		"update:modelValue",
		"focus",
		"blur"
	],
	setup(e, t) {
		let { disabledAttribut: n } = h(e), { attributesToExcludeFromRender: r } = f(e), { componentStyleHide: i } = g(e), { ariaDescribedbyLocal: a, changeModel: o, errorsId: v, helpTextId: x, htmlIdLocal: S, isErrors: C, isModel: w, labelDescriptionId: T, onBlur: E, onFocus: D, isLabelFloatLocal: O, isLabelInset: k } = p(e, t), { isClearButtonLocal: A } = m(e, { isModel: w }), { resizeClass: j } = u(e), { destroyAutosize: M, initAutosize: N, textareaRef: P, updateAutosize: F } = s(e), { clearModel: I, onInput: L } = c(e, {
			changeModel: o,
			updateAutosize: F
		}), { rowsLocal: R } = d(e), { placeholderAttributes: z } = l(e), B = _(() => !!(C.value && e.errorIcon));
		return b(() => {
			N();
		}), y(() => {
			M();
		}), {
			isLabelFloatLocal: O,
			isLabelInset: k,
			ariaDescribedbyLocal: a,
			attributesToExcludeFromRender: r,
			changeModel: o,
			clearModel: I,
			componentStyleHide: i,
			disabledAttribut: n,
			errorsId: v,
			hasErrorIcon: B,
			helpTextId: x,
			htmlIdLocal: S,
			isClearButtonLocal: A,
			isErrors: C,
			isModel: w,
			labelDescriptionId: T,
			onBlur: E,
			onFocus: D,
			onInput: L,
			placeholderAttributes: z,
			resizeClass: j,
			rowsLocal: R,
			textareaRef: P
		};
	},
	render() {
		return this.isRender ? this.readonly ? v(i, {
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
			modelValue: this.modelValue,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide,
			type: "textarea",
			valueClass: "a_code_content",
			valueTag: "div"
		}) : v("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			type: void 0,
			...this.attributesToExcludeFromRender
		}, [v("div", { class: ["a_form_element__parent", {
			a_form_element__parent_float: this.isLabelFloatLocal,
			a_form_element__parent_inset: this.isLabelInset,
			a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
			a_form_element__parent_not_empty: this.isModel
		}] }, [
			this.label || this.labelScreenReader ? v(o, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				isError: this.isErrors,
				isLabelFloat: this.isLabelFloatLocal,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required
			}) : "",
			v(r, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			v("div", { class: ["a_form_element a_form_element_textarea", { a_form_element_textarea_scalable: this.isScalable }] }, [
				this.hasErrorIcon ? v(a, {
					icon: this.errorIcon,
					class: "a_input__icon_error"
				}) : "",
				v("textarea", {
					ref: "textareaRef",
					id: this.htmlIdLocal,
					autocomplete: this.autocomplete,
					value: this.modelValue,
					rows: this.rowsLocal,
					class: [
						"a_form_control a_textarea",
						this.inputClass,
						{
							a_textarea_scalable: this.isScalable,
							a_form_element_with_one_btn: this.isClearButton,
							a_form_control_invalid: this.isErrors
						},
						this.resizeClass
					],
					disabled: this.disabledAttribut,
					"aria-required": this.required,
					"aria-invalid": this.isErrors,
					"aria-describedby": this.ariaDescribedbyLocal,
					maxlength: this.maxlength,
					...this.placeholderAttributes,
					...this.inputAttributes,
					onInput: this.onInput,
					onFocus: this.onFocus,
					onBlur: this.onBlur
				}),
				this.isClearButtonLocal ? v("div", { class: "a_form_control__actions" }, [v(t, {
					alwaysTranslate: this.alwaysTranslate,
					disabled: this.disabled,
					class: this.clearButtonClass,
					onClear: this.clearModel
				})]) : ""
			]),
			v(n, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && v(e, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
export { S as default };
