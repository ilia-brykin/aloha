import e from "../ADatepicker/ADatepicker.js";
import t from "../AErrorsText/AErrorsText.js";
import n from "../AFormHelpText/AFormHelpText.js";
import r from "../AFormLabelDescription/AFormLabelDescription.js";
import i from "../AFormReadonly/AFormReadonly.js";
import a from "../ALabel/ALabel.js";
import o from "./compositionAPI/FocusAPI.js";
import s from "./compositionAPI/IdAPI.js";
import c from "./compositionAPI/InputAttributesAPI.js";
import l from "./compositionAPI/ModelAPI.js";
import u from "./compositionAPI/ReadonlyAPI.js";
import d from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import f from "../compositionApi/UiAPI.js";
import p from "../compositionApi/UiLabelClickEventBusAPI.js";
import m from "../compositionApi/UiStyleHideAPI.js";
import h from "../../const/placements.js";
import g from "../mixins/UiDependenciesMixinProps.js";
import { h as _, onBeforeUnmount as v } from "vue";
import { uniqueId as y } from "lodash-es";
// src/ui/ADatepickerRange/ADatepickerRange.js
var b = {
	name: "ADatepickerRange",
	inheritAttrs: !1,
	mixins: [g],
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		appendToBody: {
			type: Boolean,
			default: !1
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		clearable: {
			type: Boolean,
			default: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		disabledFrom: {
			type: Boolean,
			required: !1
		},
		disabledUntil: {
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
		firstDayOfWeek: {
			type: Number,
			required: !1,
			default: 1,
			validator: (e) => e >= 1 && e <= 7
		},
		format: {
			type: [String, Object],
			default: "DD.MM.YYYY"
		},
		formatSave: {
			type: String,
			required: !1,
			default: "YYYY-MM-DD"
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
		iconDay: {
			type: [Number, String],
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => y("a_datepicker_range_")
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
		inputAttributesFrom: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		inputAttributesUntil: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		inputClass: {
			type: [
				String,
				Number,
				Boolean,
				Array,
				Object,
				Date,
				Function,
				Symbol
			],
			default: "a_datepicker__input"
		},
		inputName: {
			type: String,
			default: "date"
		},
		inputWidth: {
			type: [Number, String],
			required: !1,
			default: 270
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
		keyFrom: {
			tpe: String,
			required: !1,
			default: "from"
		},
		keyUntil: {
			tpe: String,
			required: !1,
			default: "until"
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
		labelFrom: {
			type: String,
			required: !1,
			default: "_A_DATEPICKER_RANGE_FROM_"
		},
		labelScreenReader: {
			type: String,
			required: !1,
			default: void 0
		},
		labelUntil: {
			type: String,
			required: !1,
			default: "_A_DATEPICKER_RANGE_UNTIL_"
		},
		lang: {
			type: String,
			default: "de",
			required: !1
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
		placeholderFrom: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		placeholderUntil: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		placement: {
			type: String,
			required: !1,
			default: "bottom-start",
			validator: (e) => h.indexOf(e) !== -1
		},
		popupStyle: {
			type: Object,
			required: !1,
			default: () => ({})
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
		readonlyDefaultFrom: {
			type: String,
			required: !1,
			default: void 0
		},
		readonlyDefaultUntil: {
			type: String,
			required: !1,
			default: void 0
		},
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		shortcuts: {
			type: [Boolean, Array],
			default: !0
		},
		type: {
			type: String,
			required: !1,
			default: "dateRange"
		}
	},
	setup(e, t) {
		let { attributesToExcludeFromRender: n } = d(e), { componentStyleHide: r } = m(e), { changeModel: i, errorsId: a, helpTextId: h, htmlIdLocal: g, isErrors: _, labelDescriptionId: y } = f(e, t), { changeModelFrom: b, changeModelUntil: x, modelValueFrom: S, modelValueUntil: C } = l(e, { changeModel: i }), { idFrom: w, idUntil: T } = s({ htmlIdLocal: g }), { inputAttributesFromLocal: E, inputAttributesUntilLocal: D } = c(e, {
			htmlIdLocal: g,
			idFrom: w,
			idUntil: T
		}), { setFocusToFromInput: O } = o({ idFrom: w }), { destroyEventBusClickLabel: k, initEventBusClickLabel: A } = p({
			htmlIdLocal: g,
			clickLabel: O
		}), { readonlyDefaultFromLocal: j, readonlyDefaultUntilLocal: M } = u(e);
		return A(), v(() => {
			k();
		}), {
			attributesToExcludeFromRender: n,
			changeModelFrom: b,
			changeModelUntil: x,
			componentStyleHide: r,
			errorsId: a,
			helpTextId: h,
			htmlIdLocal: g,
			idFrom: w,
			idUntil: T,
			inputAttributesFromLocal: E,
			inputAttributesUntilLocal: D,
			isErrors: _,
			labelDescriptionId: y,
			modelValueFrom: S,
			modelValueUntil: C,
			readonlyDefaultFromLocal: j,
			readonlyDefaultUntilLocal: M
		};
	},
	render() {
		return this.isRender ? this.readonly ? _(i, {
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
			type: "dateRange",
			valueParentClass: ["a_form_element_readonly_value_range", this.readonlyValueParentClass]
		}, () => [_(e, {
			id: this.idFrom,
			alwaysTranslate: this.alwaysTranslate,
			format: this.format,
			formatSave: this.formatSave,
			iconDay: this.iconDay,
			label: this.labelFrom,
			lang: this.lang,
			modelValue: this.modelValueFrom,
			readonly: !0,
			readonlyDefault: this.readonlyDefaultFromLocal,
			shortcuts: this.shortcuts,
			type: "date"
		}), _(e, {
			id: this.idUntil,
			alwaysTranslate: this.alwaysTranslate,
			format: this.format,
			formatSave: this.formatSave,
			iconDay: this.iconDay,
			lang: this.lang,
			label: this.labelUntil,
			modelValue: this.modelValueUntil,
			readonly: !0,
			readonlyDefault: this.readonlyDefaultUntilLocal,
			shortcuts: this.shortcuts,
			type: "date"
		})]) : _("div", {
			...this.$attrs,
			class: ["a_datepicker_range", this.$attrs.class],
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [_("div", { class: ["a_form_element__parent", { a_form_element__parent_invalid: this.isErrors }] }, [
			this.label && _(a, {
				id: this.idFrom,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required,
				type: this.type,
				isLabelFloat: !1,
				isError: this.isErrors
			}),
			_(r, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra
			}),
			_("div", { class: "a_datepicker_range__content" }, [
				_("div", { class: "a_datepicker_range__group a_datepicker_range__group_min" }, [_(a, {
					id: this.idFrom,
					alwaysTranslate: this.alwaysTranslate,
					extra: this.extra,
					labelClass: "a_datepicker_range__label a_datepicker_range__label_min",
					isLabelFloat: !1,
					label: this.labelFrom,
					isError: this.isErrors
				}), _(e, {
					id: this.idFrom,
					ref: "from",
					alwaysTranslate: this.alwaysTranslate,
					inputAttr: this.inputAttributesFromLocal,
					modelValue: this.modelValueFrom,
					formatSave: this.formatSave,
					firstDayOfWeek: this.firstDayOfWeek,
					appendToBody: this.appendToBody,
					popupStyle: this.popupStyle,
					iconDay: this.iconDay,
					inputName: this.inputName,
					placement: this.placement,
					clearable: this.clearable,
					shortcuts: this.shortcuts,
					lang: this.lang,
					inputClass: this.inputClass,
					placeholder: this.placeholderFrom,
					disabled: this.disabled || this.disabledFrom,
					width: this.inputWidth,
					format: this.format,
					type: "date",
					onChange: this.changeModelFrom
				})]),
				_("div", { class: "a_datepicker_range__group" }, [_(a, {
					id: this.idUntil,
					alwaysTranslate: this.alwaysTranslate,
					extra: this.extra,
					labelClass: "a_datepicker_range__label a_datepicker_range__label_max",
					isLabelFloat: !1,
					label: this.labelUntil,
					isError: this.isErrors
				}), _(e, {
					id: this.idUntil,
					ref: "until",
					alwaysTranslate: this.alwaysTranslate,
					modelValue: this.modelValueUntil,
					formatSave: this.formatSave,
					firstDayOfWeek: this.firstDayOfWeek,
					appendToBody: this.appendToBody,
					popupStyle: this.popupStyle,
					iconDay: this.iconDay,
					inputName: this.inputName,
					placement: this.placement,
					clearable: this.clearable,
					shortcuts: this.shortcuts,
					lang: this.lang,
					inputClass: this.inputClass,
					placeholder: this.placeholderUntil,
					disabled: this.disabled || this.disabledUntil,
					width: this.inputWidth,
					format: this.format,
					type: "date",
					inputAttr: this.inputAttributesUntilLocal,
					onChange: this.changeModelUntil
				})]),
				_(n, {
					hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
					alwaysTranslate: this.alwaysTranslate,
					class: "a_datepicker_range__help_text",
					id: this.helpTextId,
					html: this.helpText,
					extra: this.extra
				}),
				this.isErrors && _(t, {
					id: this.errorsId,
					alwaysTranslate: this.alwaysTranslate,
					errors: this.errors,
					errorsClass: this.errorsClass
				})
			])
		])]) : null;
	}
};
export { b as default };
