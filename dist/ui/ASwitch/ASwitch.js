import e from "../../AElement/AElement.js";
import t from "../AErrorsText/AErrorsText.js";
import n from "../AFormHelpText/AFormHelpText.js";
import r from "../AFormLabelDescription/AFormLabelDescription.js";
import i from "../AFormReadonly/AFormReadonly.js";
import a from "../../AIcon/AIcon.js";
import o from "../ALabel/ALabel.js";
import s from "../../ATranslation/ATranslation.js";
import c from "./compositionAPI/CheckedAPI.js";
import l from "./compositionAPI/LabelAPI.js";
import u from "./compositionAPI/ModelAPI.js";
import d from "./compositionAPI/OnInputAPI.js";
import f from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import p from "../compositionApi/UiAPI.js";
import m from "../compositionApi/UiDisabledAPI.js";
import h from "../compositionApi/UiStyleHideAPI.js";
import g from "../../const/placements.js";
import { computed as _, h as v, toRef as y } from "vue";
import { uniqueId as b } from "lodash-es";
// src/ui/ASwitch/ASwitch.js
var x = {
	name: "ASwitch",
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
		default: {
			type: [
				Boolean,
				String,
				Number
			],
			required: !1,
			default: void 0
		},
		defaultLabel: {
			type: String,
			required: !1,
			default: "_A_SWITCH_DEFAULT_LABEL_"
		},
		defaultValue: {
			type: [
				Boolean,
				String,
				Number
			],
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
		errorsClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		errorIcon: {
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
		falseLabel: {
			type: String,
			required: !1,
			default: "_A_SWITCH_FALSE_LABEL_"
		},
		falseValue: {
			type: [
				Boolean,
				String,
				Number
			],
			required: !1,
			default: !1
		},
		fullWidth: {
			type: Boolean,
			required: !1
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
			default: () => b("a_switch_")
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
		isHide: {
			type: Boolean,
			required: !1
		},
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isThreeState: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isTitleHtml: {
			type: Boolean,
			required: !1,
			default: void 0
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
		title: {
			type: [
				String,
				Number,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		titlePlacement: {
			type: String,
			required: !1,
			default: "top",
			validator: (e) => g.indexOf(e) !== -1
		},
		trueLabel: {
			type: String,
			required: !1,
			default: "_A_SWITCH_TRUE_LABEL_"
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
		"blur",
		"focus",
		"update:modelValue"
	],
	setup(e, t) {
		let n = y(e, "errorIcon"), r = y(e, "label"), i = y(e, "labelScreenReader"), { disabledAttribut: a } = m(e), { attributesToExcludeFromRender: o } = f(e), { componentStyleHide: s } = h(e), { ariaDescribedbyLocal: g, changeModel: v, clearModel: b, errorsId: x, helpTextId: S, htmlIdLocal: C, initDefaultModel: w, isErrors: T, isModel: E, labelDescriptionId: D, onBlur: O, onFocus: k } = p(e, t), { isModelDefault: A, isModelFalse: j, isModelTrue: M } = u(e), { labelValueLocal: N } = l(e, {
			isModelFalse: j,
			isModelTrue: M
		}), { isChecked: P } = c({
			isModelFalse: j,
			isModelTrue: M
		}), { onInput: F, onKeydown: I } = d(e, {
			changeModel: v,
			isModelFalse: j,
			isModelTrue: M
		});
		w();
		let L = _(() => !!(T.value && n.value));
		return {
			ariaDescribedbyLocal: g,
			ariaLabelledbyLocal: _(() => r.value || i.value ? `${C.value}_label` : void 0),
			attributesToExcludeFromRender: o,
			clearModel: b,
			componentStyleHide: s,
			disabledAttribut: a,
			errorsId: x,
			hasErrorIcon: L,
			helpTextId: S,
			htmlIdLocal: C,
			isChecked: P,
			isErrors: T,
			isModel: E,
			isModelDefault: A,
			labelDescriptionId: D,
			labelValueLocal: N,
			onBlur: O,
			onFocus: k,
			onInput: F,
			onKeydown: I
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
			modelValue: this.labelValueLocal,
			required: this.required,
			style: this.componentStyleHide,
			type: "switch"
		}) : v("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			type: void 0,
			...this.attributesToExcludeFromRender
		}, [v("div", { class: ["a_form_element__parent", { a_form_element__parent_not_empty: this.isModel }] }, [
			this.label || this.labelScreenReader ? v(o, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required,
				isError: this.isErrors
			}) : "",
			v(r, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra
			}),
			v("div", { class: ["a_switch__wrapper", { a_switch__wrapper_has_error_icon: this.hasErrorIcon }] }, [this.hasErrorIcon && v(a, {
				icon: this.errorIcon,
				class: "a_input__icon_error a_switch__error_icon"
			}), v(e, {
				class: ["a_switch", {
					a_switch_undefined: this.isModelDefault,
					a_switch_invalid: this.isErrors,
					a_switch_auto: !this.fullWidth
				}],
				classDefault: "",
				isTitleHtml: this.isTitleHtml,
				tag: "div",
				title: this.title,
				titlePlacement: this.titlePlacement,
				type: "text"
			}, { default: () => [v("input", {
				id: this.htmlIdLocal,
				"aria-labelledby": this.ariaLabelledbyLocal,
				"aria-describedby": this.ariaDescribedbyLocal,
				"aria-invalid": this.isErrors,
				"aria-required": this.required,
				checked: this.isChecked,
				indeterminate: this.isThreeState && this.isModelDefault,
				role: this.isThreeState ? void 0 : "switch",
				class: ["a_switch__input", this.inputClass],
				disabled: this.disabledAttribut,
				type: "checkbox",
				...this.inputAttributes,
				onClick: this.onInput,
				onKeydown: this.onKeydown,
				onFocus: this.onFocus,
				onBlur: this.onBlur
			}), v(s, {
				alwaysTranslate: this.alwaysTranslate,
				tag: "label",
				class: ["a_switch__label", { a_switch__label_full: this.fullWidth }],
				for: this.htmlIdLocal,
				extra: this.extra,
				html: this.labelValueLocal
			})] })]),
			v(n, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && v(t, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
export { x as default };
