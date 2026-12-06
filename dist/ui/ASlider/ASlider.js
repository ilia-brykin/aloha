import e from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import t from "../../AElement/AElement.js";
import n from "../AErrorsText/AErrorsText.js";
import r from "../AFormHelpText/AFormHelpText.js";
import i from "../AFormLabelDescription/AFormLabelDescription.js";
import a from "../ALabel/ALabel.js";
import o from "../AFormReadonly/AFormReadonly.js";
import s from "../compositionApi/UiAPI.js";
import c from "../compositionApi/UiDisabledAPI.js";
import l from "../compositionApi/UiStyleHideAPI.js";
import u from "./compositionAPI/AriaAttributesAPI.js";
import d from "./compositionAPI/AttributesAPI.js";
import f from "./compositionAPI/DataAPI.js";
import p from "./compositionAPI/DragAndDropAPI.js";
import m from "./compositionAPI/LabelAPI.js";
import h from "./compositionAPI/MarksAPI.js";
import g from "./compositionAPI/SliderAPI.js";
import _ from "./compositionAPI/StopsAPI.js";
import v from "./compositionAPI/StylesAPI.js";
import y from "./compositionAPI/TitleAPI.js";
import { h as b, onBeforeUnmount as x, onMounted as ee } from "vue";
import { uniqueId as S } from "lodash-es";
//#region src/ui/ASlider/ASlider.js
var C = {
	name: "ASlider",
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
		data: {
			type: Array,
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
		formatValue: {
			type: Function,
			required: !1,
			default: void 0
		},
		height: {
			type: String,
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
			default: () => S("a_slider_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		isDataSimpleArray: {
			type: Boolean,
			required: !1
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
		isTitleHtml: {
			type: Boolean,
			required: !1,
			default: !0
		},
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		keyLabel: {
			type: String,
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
		marks: {
			type: Object,
			required: !1,
			default: void 0
		},
		max: {
			type: Number,
			required: !1,
			default: 100
		},
		min: {
			type: Number,
			required: !1,
			default: 0
		},
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelUndefined: {
			type: [Number, Array],
			required: !1,
			default: 0
		},
		modelValue: {
			type: [
				String,
				Number,
				Array
			],
			required: !1,
			default: void 0
		},
		range: {
			type: Boolean,
			required: !1,
			default: !1
		},
		rangeAriaLabel: {
			type: String,
			required: !1,
			default: "_A_SLIDER_RANGE_ARIA_LABEL_{{min}}_{{max}}_"
		},
		rangeFirstButtonAriaLabel: {
			type: String,
			required: !1,
			default: "_A_SLIDER_RANGE_FIRST_BUTTON_ARIA_LABEL_"
		},
		rangeSecondButtonAriaLabel: {
			type: String,
			required: !1,
			default: "_A_SLIDER_RANGE_SECOND_BUTTON_ARIA_LABEL_"
		},
		rangeAllowCross: {
			type: Boolean,
			required: !1,
			default: !1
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
		showStops: {
			type: Boolean,
			required: !1
		},
		step: {
			type: Number,
			required: !1,
			default: 1
		},
		vertical: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: [
		"update:modelValue",
		"input",
		"change"
	],
	setup(t, n) {
		let { disabledAttribut: r } = c(t), { attributesToExcludeFromRender: i } = e(t), { componentStyleHide: a } = l(t), { ariaDescribedbyLocal: o, changeModel: b, errorsId: S, helpTextId: C, htmlIdLocal: w, isErrors: T, isModel: E, labelDescriptionId: D, onBlur: O, onFocus: k } = s(t, n), { secondButtonHtmlId: A } = d(t, { htmlIdLocal: w }), { dataLocal: j, maxValueDataLocal: M, minValueDataLocal: N } = f(t), { clickLabel: P } = m(), { dragging: F, firstButtonRef: I, firstValue: L, getPosition: R, initSlider: z, maxValue: B, minValue: V, modelValueLocal: H, onButtonKeyDown: U, onMarkerClick: W, onSliderClick: G, resetSize: K, secondButtonRef: q, secondValue: J, setPosition: Y, sliderRef: te, sliderSize: X } = g(t, {
			changeModel: b,
			dataLocal: j,
			maxValueDataLocal: M,
			minValueDataLocal: N
		}), { firstButtonTitle: Z, formatValueLocal: Q, secondButtonTitle: ne } = y(t, {
			firstValue: L,
			secondValue: J
		}), { draggingFirst: re, draggingSecond: ie, hoveringFirst: ae, hoveringSecond: oe, onButtonMouseDown: se, onButtonMouseEnter: ce, onButtonMouseLeave: le, removeEventListenersFirstButton: ue, removeEventListenersSecondButton: de } = p(t, {
			dragging: F,
			firstValue: L,
			getPosition: R,
			htmlIdLocal: w,
			resetSize: K,
			secondButtonHtmlId: A,
			secondValue: J,
			setPosition: Y,
			sliderSize: X
		}), { markList: fe } = h(t), { barStyle: pe, firstButtonStyle: me, runwayStyle: he, secondButtonStyle: ge } = v(t, {
			firstValue: L,
			getPosition: R,
			secondValue: J
		}), { buttonAriaLabelledby: _e, buttonAriaOrientation: ve, firstButtonAriaLabelObj: ye, firstButtonAriaValueMax: be, firstButtonAriaValueMin: $, secondButtonAriaLabelObj: xe, secondButtonAriaValueMax: Se, secondButtonAriaValueMin: Ce, sliderAriaLabelObj: we, sliderRole: Te } = u(t, {
			firstValue: L,
			formatValueLocal: Q,
			htmlIdLocal: w,
			maxValueDataLocal: M,
			minValueDataLocal: N,
			secondValue: J
		}), { getStopStyle: Ee, stops: De } = _(t, { dataLocal: j });
		return ee(() => {
			z();
		}), x(() => {
			ue(), de();
		}), {
			buttonAriaLabelledby: _e,
			buttonAriaOrientation: ve,
			firstButtonAriaValueMax: be,
			firstButtonAriaValueMin: $,
			sliderAriaLabelObj: we,
			draggingFirst: re,
			draggingSecond: ie,
			sliderRole: Te,
			ariaDescribedbyLocal: o,
			clickLabel: P,
			attributesToExcludeFromRender: i,
			barStyle: pe,
			componentStyleHide: a,
			dataLocal: j,
			disabledAttribut: r,
			firstButtonAriaLabelObj: ye,
			errorsId: S,
			firstButtonRef: I,
			firstButtonStyle: me,
			firstButtonTitle: Z,
			secondButtonAriaLabelObj: xe,
			firstValue: L,
			secondButtonAriaValueMax: Se,
			secondButtonAriaValueMin: Ce,
			formatValueLocal: Q,
			secondButtonHtmlId: A,
			getStopStyle: Ee,
			helpTextId: C,
			hoveringFirst: ae,
			hoveringSecond: oe,
			htmlIdLocal: w,
			isErrors: T,
			isModel: E,
			labelDescriptionId: D,
			markList: fe,
			maxValue: B,
			minValue: V,
			modelValueLocal: H,
			modelValueReadonly: () => E.value ? t.range && Array.isArray(H.value) ? `${Q(H.value[0])} - ${Q(H.value[1])}` : Q(H.value) : t.readonlyDefault,
			onBlur: O,
			onButtonKeyDown: U,
			onButtonMouseDown: se,
			onButtonMouseEnter: ce,
			onButtonMouseLeave: le,
			onFocus: k,
			onMarkerClick: W,
			onSliderClick: G,
			resetSize: K,
			runwayStyle: he,
			secondButtonRef: q,
			secondButtonStyle: ge,
			secondButtonTitle: ne,
			secondValue: J,
			sliderRef: te,
			stops: De
		};
	},
	render() {
		return this.isRender ? this.readonly ? b(o, {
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
			modelValue: this.modelValueReadonly(),
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide
		}) : b("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [b("div", { class: ["a_form_element__parent", { a_form_element__parent_not_empty: this.isModel }] }, [
			this.label || this.labelScreenReader ? b(a, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				clickLabel: this.clickLabel,
				extra: this.extra,
				hideFor: !0,
				isError: this.isErrors,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required,
				tag: "div"
			}) : "",
			b(i, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: !1
			}),
			b("div", { class: "a_form_element" }, [b("div", {
				class: ["a_slider", {
					a_slider_vertical: this.vertical,
					a_slider_disabled: this.disabled,
					a_slider_invalid: this.isErrors
				}],
				role: this.sliderRole,
				...this.sliderAriaLabelObj
			}, [b("div", {
				ref: "sliderRef",
				class: "a_slider__runway",
				style: this.runwayStyle,
				onClick: this.onSliderClick
			}, [
				b("div", {
					class: "a_slider__bar",
					style: this.barStyle
				}),
				b(t, {
					ref: "firstButtonRef",
					id: this.htmlIdLocal,
					type: "button",
					tag: "div",
					ariaDisabled: this.disabled,
					classDefault: "",
					class: ["a_slider__button", {
						a_slider__button_dragging: this.draggingFirst,
						a_slider__button_hover: this.hoveringFirst
					}],
					style: this.firstButtonStyle,
					tabindex: this.disabled ? -1 : 0,
					title: this.firstButtonTitle,
					isTitleHtml: this.isTitleHtml,
					role: "slider",
					"aria-valuemin": this.firstButtonAriaValueMin,
					"aria-valuemax": this.firstButtonAriaValueMax,
					"aria-valuenow": this.firstValue ?? this.firstButtonAriaValueMin,
					"aria-labelledby": this.range ? void 0 : this.buttonAriaLabelledby,
					"aria-valuetext": this.firstButtonTitle,
					"aria-orientation": this.buttonAriaOrientation,
					"aria-disabled": this.disabledAttribut,
					...this.firstButtonAriaLabelObj,
					onMousedown: (e) => this.onButtonMouseDown(e, !0),
					onMouseenter: () => this.onButtonMouseEnter(!0),
					onMouseleave: () => this.onButtonMouseLeave(!0),
					onKeydown: (e) => this.onButtonKeyDown(e, !0)
				}, () => [b("div", { class: "a_slider__button__child" })]),
				this.range && b(t, {
					ref: "secondButtonRef",
					id: this.secondButtonHtmlId,
					type: "button",
					tag: "div",
					ariaDisabled: this.disabled,
					classDefault: "",
					class: ["a_slider__button", {
						a_slider__button_dragging: this.draggingSecond,
						a_slider__button_hover: this.hoveringSecond
					}],
					style: this.secondButtonStyle,
					tabindex: this.disabled ? -1 : 0,
					title: this.secondButtonTitle,
					isTitleHtml: this.isTitleHtml,
					role: "slider",
					"aria-valuemin": this.secondButtonAriaValueMin,
					"aria-valuemax": this.secondButtonAriaValueMax,
					"aria-valuenow": this.secondValue ?? this.secondButtonAriaValueMin,
					"aria-valuetext": this.secondButtonTitle,
					"aria-orientation": this.buttonAriaOrientation,
					"aria-disabled": this.disabledAttribut,
					...this.secondButtonAriaLabelObj,
					onMousedown: (e) => this.onButtonMouseDown(e, !1),
					onMouseenter: () => this.onButtonMouseEnter(!1),
					onMouseleave: () => this.onButtonMouseLeave(!1),
					onKeydown: (e) => this.onButtonKeyDown(e, !1)
				}, () => [b("div", { class: "a_slider__button__child" })]),
				this.stops.length > 0 ? b("div", {
					"aria-hidden": "true",
					class: "a_slider__stops"
				}, this.stops.map((e) => b("div", {
					class: "a_slider__stop",
					style: this.vertical ? e.stylesVertical : e.stylesHorizontal
				}))) : "",
				this.markList.length > 0 && [b("div", { class: "a_slider__stops" }, this.markList.map((e) => b("div", {
					class: ["a_slider__stop", "a_slider__marks-stop"],
					style: this.getStopStyle(e.position)
				}))), b("div", { class: "a_slider__marks" }, this.markList.map((e) => b("div", {
					class: "a_slider__marks-text",
					style: this.getStopStyle(e.position),
					onClick: () => this.onMarkerClick(e.position)
				}, e.mark)))]
			])])]),
			b(r, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && b(n, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
//#endregion
export { C as default };
