import e from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import t from "../AErrorsText/AErrorsText.js";
import n from "../AFormHelpText/AFormHelpText.js";
import r from "../AFormLabelDescription/AFormLabelDescription.js";
import i from "../ALabel/ALabel.js";
import a from "../AFormReadonly/AFormReadonly.js";
import o from "../compositionApi/UiAPI.js";
import s from "../compositionApi/UiStyleHideAPI.js";
import c from "../compositionApi/UiLabelClickEventBusAPI.js";
import l from "../mixins/UiDependenciesMixinProps.js";
import u from "./utils/Types.js";
import d from "../AInputNumber/AInputNumber.js";
import f from "./compositionAPI/FocusAPI.js";
import p from "./compositionAPI/IdAPI.js";
import m from "./compositionAPI/InputAttributesAPI.js";
import h from "./compositionAPI/ModelAPI.js";
import g from "./compositionAPI/ReadonlyAPI.js";
import _ from "./compositionAPI/TypeAPI.js";
import { h as v, onBeforeUnmount as y } from "vue";
import { uniqueId as b } from "lodash-es";
//#region src/ui/AInputNumberRange/AInputNumberRange.js
var x = {
	name: "AInputNumberRange",
	inheritAttrs: !1,
	mixins: [l],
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
		controlsType: {
			type: String,
			required: !1,
			default: "plus-minus",
			validator: (e) => ["plus-minus", "arrows"].indexOf(e) !== -1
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
		errorsAll: {
			type: Object,
			required: !1,
			default: () => ({})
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
		iconPrepend: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => b("a_input_number_range_")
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
		inputAttributesMax: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		inputAttributesMin: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		inputWidth: {
			type: [Number, String],
			required: !1,
			default: 200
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
		keyMax: {
			tpe: String,
			required: !1,
			default: "max"
		},
		keyMin: {
			tpe: String,
			required: !1,
			default: "min"
		},
		label: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		labelClass: {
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
		labelMax: {
			type: String,
			required: !1,
			default: "_A_INPUT_NUMBER_RANGE_LABEL_MAX_"
		},
		labelMin: {
			type: String,
			required: !1,
			default: "_A_INPUT_NUMBER_RANGE_LABEL_MIN_"
		},
		labelScreenReader: {
			type: String,
			required: !1,
			default: void 0
		},
		max: {
			type: Number,
			required: !1,
			default: void 0
		},
		min: {
			type: Number,
			required: !1,
			default: void 0
		},
		modelUndefined: {
			required: !1,
			default: void 0
		},
		modelValue: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		options: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		placeholderMax: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		placeholderMin: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		precision: {
			type: Number,
			validator: (e) => e >= 0 && e === Number.parseInt(`${e}`, 10)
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
		readonlyDefaultMax: {
			type: String,
			required: !1,
			default: void 0
		},
		readonlyDefaultMin: {
			type: String,
			required: !1,
			default: void 0
		},
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		step: {
			type: Number,
			required: !1,
			default: 1
		},
		stepStrictly: {
			type: Boolean,
			required: !1
		},
		type: {
			type: String,
			required: !1,
			default: "numberRange",
			validator: (e) => u.indexOf(e) !== -1
		}
	},
	emits: ["update:modelValue"],
	setup(t, n) {
		let { attributesToExcludeFromRender: r } = e(t), { componentStyleHide: i } = s(t), { changeModel: a, errorsId: l, helpTextId: u, htmlIdLocal: d, isErrors: v, labelDescriptionId: b } = o(t, n), { changeModelMax: x, changeModelMin: S, modelValueMax: C, modelValueMin: w } = h(t, { changeModel: a }), { idMax: T, idMin: E } = p({ htmlIdLocal: d }), { typeLocal: D } = _(t), { inputAttributesMaxLocal: O, inputAttributesMinLocal: k } = m(t, {
			htmlIdLocal: d,
			idMax: T,
			idMin: E
		}), { setFocusToMinInput: A } = f({ idMin: E }), { destroyEventBusClickLabel: j, initEventBusClickLabel: M } = c({
			htmlIdLocal: d,
			clickLabel: A
		}), { readonlyDefaultMaxLocal: N, readonlyDefaultMinLocal: P } = g(t);
		return M(), y(() => {
			j();
		}), {
			attributesToExcludeFromRender: r,
			changeModelMax: x,
			changeModelMin: S,
			componentStyleHide: i,
			errorsId: l,
			helpTextId: u,
			htmlIdLocal: d,
			idMax: T,
			idMin: E,
			inputAttributesMaxLocal: O,
			inputAttributesMinLocal: k,
			isErrors: v,
			labelDescriptionId: b,
			modelValueMax: C,
			modelValueMin: w,
			readonlyDefaultMaxLocal: N,
			readonlyDefaultMinLocal: P,
			typeLocal: D
		};
	},
	render() {
		return this.isRender ? this.readonly ? v(a, {
			...this.$attrs,
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			excludeRenderAttributes: this.excludeRenderAttributes,
			extra: this.extra,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			isRange: !0,
			label: this.label,
			labelClass: this.labelClass,
			labelScreenReader: this.labelScreenReader,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide,
			type: "numberRange",
			valueParentClass: ["a_form_element_readonly_value_range", this.readonlyValueParentClass]
		}, () => [v(d, {
			id: this.idMin,
			alwaysTranslate: this.alwaysTranslate,
			inputWidth: this.inputWidth,
			label: this.labelMin,
			max: this.max,
			min: this.min,
			precision: this.precision,
			readonly: !0,
			readonlyDefault: this.readonlyDefaultMinLocal,
			type: this.typeLocal,
			required: this.required,
			modelValue: this.modelValueMin
		}), v(d, {
			id: this.idMax,
			alwaysTranslate: this.alwaysTranslate,
			inputWidth: this.inputWidth,
			label: this.labelMax,
			max: this.max,
			min: this.min,
			precision: this.precision,
			readonly: !0,
			readonlyDefault: this.readonlyDefaultMaxLocal,
			type: this.typeLocal,
			required: this.required,
			modelValue: this.modelValueMax
		})]) : v("div", {
			...this.$attrs,
			class: ["a_input_number_range", this.$attrs.class],
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [v("div", { class: ["a_form_element__parent", { a_form_element__parent_invalid: this.isErrors }] }, [
			this.label ? v(i, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required,
				type: this.type,
				isLabelFloat: !1,
				isError: this.isErrors
			}) : "",
			v(r, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra
			}),
			v("div", { class: "a_input_number_range__content" }, [v("div", { class: "a_input_number_range__group a_input_number_range__group_min" }, [v(i, {
				id: this.idMin,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				labelClass: "a_input_number_range__label a_input_number_range__label_min",
				isLabelFloat: !1,
				label: this.labelMin,
				isError: this.isErrors
			}), v(d, {
				id: this.idMin,
				alwaysTranslate: this.alwaysTranslate,
				controlsType: this.controlsType,
				iconPrepend: this.iconPrepend,
				inputWidth: this.inputWidth,
				labelPosition: "float",
				max: this.max,
				min: this.min,
				modelUndefined: this.modelUndefined,
				precision: this.precision,
				step: this.step,
				stepStrictly: this.stepStrictly,
				type: this.typeLocal,
				disabled: this.disabled,
				inputAttributes: this.inputAttributesMinLocal,
				required: this.required,
				modelValue: this.modelValueMin,
				placeholder: this.placeholderMin,
				change: this.changeModelMin
			})]), v("div", { class: "a_input_number_range__group a_input_number_range__group_max" }, [v(i, {
				id: this.idMax,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				labelClass: "a_input_number_range__label a_input_number_range__label_max",
				isLabelFloat: !1,
				label: this.labelMax,
				isError: this.isErrors
			}), v(d, {
				id: this.idMax,
				alwaysTranslate: this.alwaysTranslate,
				controlsType: this.controlsType,
				iconPrepend: this.iconPrepend,
				inputWidth: this.inputWidth,
				labelPosition: "float",
				max: this.max,
				min: this.min,
				modelUndefined: this.modelUndefined,
				precision: this.precision,
				step: this.step,
				stepStrictly: this.stepStrictly,
				type: this.typeLocal,
				disabled: this.disabled,
				inputAttributes: this.inputAttributesMaxLocal,
				required: this.required,
				modelValue: this.modelValueMax,
				placeholder: this.placeholderMax,
				change: this.changeModelMax
			})])]),
			v(n, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors ? v(t, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			}) : ""
		])]) : null;
	}
};
//#endregion
export { x as default };
