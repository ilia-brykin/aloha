import e from "../../AElement/AElement.js";
import t from "../AErrorsText/AErrorsText.js";
import n from "../AFormHelpText/AFormHelpText.js";
import r from "../AFormReadonly/AFormReadonly.js";
import i from "./compositionAPI/LabelAPI.js";
import a from "./compositionAPI/ReadonlyAPI.js";
import o from "./compositionAPI/TrueFalseValueAPI.js";
import s from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import c from "../compositionApi/UiAPI.js";
import l from "../compositionApi/UiDisabledAPI.js";
import u from "../compositionApi/UiStyleHideAPI.js";
import { h as d } from "vue";
import { uniqueId as f } from "lodash-es";
// src/ui/AOneCheckbox/AOneCheckbox.js
var p = {
	name: "AOneCheckbox",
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
		falseValue: {
			type: [
				Boolean,
				String,
				Number
			],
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
			default: () => f("a_one_checkbox_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		indeterminate: {
			type: Boolean,
			required: !1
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
		isHide: {
			type: Boolean,
			required: !1
		},
		isLabelTitle: {
			type: Boolean,
			required: !1
		},
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isWidthAuto: {
			type: Boolean,
			required: !1
		},
		label: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		labelAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		labelClass: {
			type: [String, Object],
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
			type: [
				Boolean,
				String,
				Number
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
		slotName: {
			type: String,
			required: !1,
			default: void 0
		},
		trueValue: {
			type: [
				Boolean,
				String,
				Number
			],
			required: !1,
			default: !0
		}
	},
	emits: [
		"update:modelValue",
		"focus",
		"blur"
	],
	setup(e, t) {
		let { disabledAttribut: n } = l(e), { attributesToExcludeFromRender: r } = s(e), { componentStyleHide: d } = u(e), { ariaDescribedbyLocal: f, changeModel: p, errorsId: m, helpTextId: h, htmlIdLocal: g, isErrors: _, onBlur: v, onFocus: y } = c(e, t), { isChecked: b, onClick: x, onKeydown: S } = o(e, { changeModel: p }), { hasLabel: C } = i(e), { modelValueReadonly: w } = a(e);
		return {
			ariaDescribedbyLocal: f,
			attributesToExcludeFromRender: r,
			componentStyleHide: d,
			disabledAttribut: n,
			errorsId: m,
			hasLabel: C,
			helpTextId: h,
			htmlIdLocal: g,
			isChecked: b,
			isErrors: _,
			modelValueReadonly: w,
			onBlur: v,
			onClick: x,
			onFocus: y,
			onKeydown: S
		};
	},
	render() {
		return this.isRender ? this.readonly ? d(r, {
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
			type: "oneCheckbox"
		}) : d("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			type: void 0,
			...this.attributesToExcludeFromRender
		}, [d("div", { class: ["a_form_element__parent"] }, [
			d("div", { class: "a_form_element" }, [d("div", { class: ["a_custom_control a_custom_checkbox", { a_custom_control_invalid: this.isErrors }] }, [d("input", {
				id: this.htmlIdLocal,
				value: this.modelValue,
				type: "checkbox",
				checked: this.isChecked,
				class: "a_custom_control_input",
				disabled: this.disabledAttribut,
				"aria-required": this.required,
				"aria-invalid": this.isErrors,
				"aria-describedby": this.ariaDescribedbyLocal,
				indeterminate: this.indeterminate,
				...this.inputAttributes,
				onClick: this.onClick,
				onKeydown: this.onKeydown,
				onFocus: this.onFocus,
				onBlur: this.onBlur
			}), d(e, {
				alwaysTranslate: this.alwaysTranslate,
				class: ["a_custom_control_label", { a_custom_control_label_width_auto: this.isWidthAuto }],
				extra: this.extra,
				for: this.htmlIdLocal,
				tag: "label",
				title: this.isLabelTitle ? this.label : void 0,
				type: "text",
				...this.labelAttributes
			}, () => [this.$slots?.[this.slotName] ? this.$slots[this.slotName]({
				id: this.htmlIdLocal,
				labelClass: ["a_custom_control_label__text", this.labelClass],
				label: this.label,
				labelScreenReader: this.labelScreenReader,
				props: this.$props,
				required: this.required
			}) : this.hasLabel && d("span", { class: ["a_custom_control_label__text", this.labelClass] }, [d(e, {
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				html: this.label,
				textScreenReader: this.labelScreenReader,
				tag: "span",
				title: this.isLabelTitle ? this.label : void 0,
				type: "text"
			}), this.required ? d("span", null, "*") : ""])])])]),
			d(n, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && d(t, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
export { p as default };
