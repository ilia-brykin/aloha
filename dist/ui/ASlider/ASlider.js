import e from "../../AElement/AElement.js";
import t from "../AErrorsText/AErrorsText.js";
import n from "../AFormHelpText/AFormHelpText.js";
import r from "../AFormLabelDescription/AFormLabelDescription.js";
import i from "../AFormReadonly/AFormReadonly.js";
import a from "../ALabel/ALabel.js";
import o from "./compositionAPI/AriaAttributesAPI.js";
import s from "./compositionAPI/AttributesAPI.js";
import c from "./compositionAPI/DataAPI.js";
import l from "./compositionAPI/DragAndDropAPI.js";
import u from "./compositionAPI/LabelAPI.js";
import d from "./compositionAPI/MarksAPI.js";
import f from "./compositionAPI/SliderAPI.js";
import p from "./compositionAPI/StopsAPI.js";
import m from "./compositionAPI/StylesAPI.js";
import h from "./compositionAPI/TitleAPI.js";
import g from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import _ from "../compositionApi/UiAPI.js";
import v from "../compositionApi/UiDisabledAPI.js";
import y from "../compositionApi/UiStyleHideAPI.js";
import { h as b, onBeforeUnmount as ee, onMounted as x } from "vue";
import { uniqueId as S } from "lodash-es";
// src/ui/ASlider/ASlider.js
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
	setup(e, t) {
		let { disabledAttribut: n } = v(e), { attributesToExcludeFromRender: r } = g(e), { componentStyleHide: i } = y(e), { ariaDescribedbyLocal: a, changeModel: b, errorsId: S, helpTextId: C, htmlIdLocal: w, isErrors: T, isModel: E, labelDescriptionId: D, onBlur: O, onFocus: k } = _(e, t), { secondButtonHtmlId: A } = s(e, { htmlIdLocal: w }), { dataLocal: j, maxValueDataLocal: M, minValueDataLocal: N } = c(e), { clickLabel: P } = u(), { dragging: F, firstButtonRef: I, firstValue: L, getPosition: R, initSlider: z, maxValue: B, minValue: V, modelValueLocal: H, onButtonKeyDown: U, onMarkerClick: W, onSliderClick: G, resetSize: K, secondButtonRef: q, secondValue: J, setPosition: te, sliderRef: Y, sliderSize: X } = f(e, {
			changeModel: b,
			dataLocal: j,
			maxValueDataLocal: M,
			minValueDataLocal: N
		}), { firstButtonTitle: Z, formatValueLocal: Q, secondButtonTitle: ne } = h(e, {
			firstValue: L,
			secondValue: J
		}), { draggingFirst: re, draggingSecond: ie, hoveringFirst: ae, hoveringSecond: oe, onButtonMouseDown: se, onButtonMouseEnter: ce, onButtonMouseLeave: le, removeEventListenersFirstButton: ue, removeEventListenersSecondButton: de } = l(e, {
			dragging: F,
			firstValue: L,
			getPosition: R,
			htmlIdLocal: w,
			resetSize: K,
			secondButtonHtmlId: A,
			secondValue: J,
			setPosition: te,
			sliderSize: X
		}), { markList: fe } = d(e), { barStyle: pe, firstButtonStyle: me, runwayStyle: he, secondButtonStyle: ge } = m(e, {
			firstValue: L,
			getPosition: R,
			secondValue: J
		}), { buttonAriaLabelledby: _e, buttonAriaOrientation: ve, firstButtonAriaLabelObj: ye, firstButtonAriaValueMax: be, firstButtonAriaValueMin: $, secondButtonAriaLabelObj: xe, secondButtonAriaValueMax: Se, secondButtonAriaValueMin: Ce, sliderAriaLabelObj: we, sliderRole: Te } = o(e, {
			firstValue: L,
			formatValueLocal: Q,
			htmlIdLocal: w,
			maxValueDataLocal: M,
			minValueDataLocal: N,
			secondValue: J
		}), { getStopStyle: Ee, stops: De } = p(e, { dataLocal: j });
		return x(() => {
			z();
		}), ee(() => {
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
			ariaDescribedbyLocal: a,
			clickLabel: P,
			attributesToExcludeFromRender: r,
			barStyle: pe,
			componentStyleHide: i,
			dataLocal: j,
			disabledAttribut: n,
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
			modelValueReadonly: () => E.value ? e.range && Array.isArray(H.value) ? `${Q(H.value[0])} - ${Q(H.value[1])}` : Q(H.value) : e.readonlyDefault,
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
			sliderRef: Y,
			stops: De
		};
	},
	render() {
		return this.isRender ? this.readonly ? b(i, {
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
			b(r, {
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
				b(e, {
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
				this.range && b(e, {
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
			b(n, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && b(t, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
export { C as default };
