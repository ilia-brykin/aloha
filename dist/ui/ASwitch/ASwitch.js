import e from "../../AIcon/AIcon.js";
import t from "../../ATranslation/ATranslation.js";
import n from "../../const/placements.js";
import r from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import i from "../../AElement/AElement.js";
import a from "../AErrorsText/AErrorsText.js";
import o from "../AFormHelpText/AFormHelpText.js";
import s from "../AFormLabelDescription/AFormLabelDescription.js";
import c from "../ALabel/ALabel.js";
import l from "../AFormReadonly/AFormReadonly.js";
import u from "../compositionApi/UiAPI.js";
import d from "../compositionApi/UiDisabledAPI.js";
import f from "../compositionApi/UiStyleHideAPI.js";
import p from "./compositionAPI/CheckedAPI.js";
import m from "./compositionAPI/LabelAPI.js";
import h from "./compositionAPI/ModelAPI.js";
import g from "./compositionAPI/OnInputAPI.js";
import { computed as _, h as v, toRef as y } from "vue";
import { uniqueId as b } from "lodash-es";
//#region src/ui/ASwitch/ASwitch.js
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
			validator: (e) => n.indexOf(e) !== -1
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
		let n = y(e, "errorIcon"), i = y(e, "label"), a = y(e, "labelScreenReader"), { disabledAttribut: o } = d(e), { attributesToExcludeFromRender: s } = r(e), { componentStyleHide: c } = f(e), { ariaDescribedbyLocal: l, changeModel: v, clearModel: b, errorsId: x, helpTextId: S, htmlIdLocal: C, initDefaultModel: w, isErrors: T, isModel: E, labelDescriptionId: D, onBlur: O, onFocus: k } = u(e, t), { isModelDefault: A, isModelFalse: j, isModelTrue: M } = h(e), { labelValueLocal: N } = m(e, {
			isModelFalse: j,
			isModelTrue: M
		}), { isChecked: P } = p({
			isModelFalse: j,
			isModelTrue: M
		}), { onInput: F, onKeydown: I } = g(e, {
			changeModel: v,
			isModelFalse: j,
			isModelTrue: M
		});
		w();
		let L = _(() => !!(T.value && n.value));
		return {
			ariaDescribedbyLocal: l,
			ariaLabelledbyLocal: _(() => i.value || a.value ? `${C.value}_label` : void 0),
			attributesToExcludeFromRender: s,
			clearModel: b,
			componentStyleHide: c,
			disabledAttribut: o,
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
		return this.isRender ? this.readonly ? v(l, {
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
			this.label || this.labelScreenReader ? v(c, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required,
				isError: this.isErrors
			}) : "",
			v(s, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra
			}),
			v("div", { class: ["a_switch__wrapper", { a_switch__wrapper_has_error_icon: this.hasErrorIcon }] }, [this.hasErrorIcon && v(e, {
				icon: this.errorIcon,
				class: "a_input__icon_error a_switch__error_icon"
			}), v(i, {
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
			}), v(t, {
				alwaysTranslate: this.alwaysTranslate,
				tag: "label",
				class: ["a_switch__label", { a_switch__label_full: this.fullWidth }],
				for: this.htmlIdLocal,
				extra: this.extra,
				html: this.labelValueLocal
			})] })]),
			v(o, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && v(a, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
//#endregion
export { x as default };
