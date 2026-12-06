import e from "../../AIcon/AIcon.js";
import { getTranslatedText as t } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import n from "../../ATranslation/ATranslation.js";
import r from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import i from "../AErrorsText/AErrorsText.js";
import a from "../AFormHelpText/AFormHelpText.js";
import o from "../AFormLabelDescription/AFormLabelDescription.js";
import s from "../ALabel/ALabel.js";
import c from "../AFormReadonly/AFormReadonly.js";
import l from "../compositionApi/UiAPI.js";
import u from "../compositionApi/UiDisabledAPI.js";
import d from "../compositionApi/UiStyleHideAPI.js";
import f from "./compositionAPI/DeprecatedAPI.js";
import p from "./compositionAPI/KeyboardAPI.js";
import m from "./compositionAPI/LevelAPI.js";
import h from "./compositionAPI/ModelAPI.js";
import g from "./compositionAPI/PointerAPI.js";
import _ from "./compositionAPI/TextAPI.js";
import { Star as v, StarFill as y } from "./utils/icons.js";
import { h as b } from "vue";
import { isInteger as x, uniqueId as S } from "lodash-es";
//#region src/ui/ARate/ARate.js
var C = {
	name: "ARate",
	inheritAttrs: !1,
	props: {
		allowHalf: {
			type: Boolean,
			required: !1,
			default: !1
		},
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		clearable: {
			type: Boolean,
			required: !1,
			default: !1
		},
		colors: {
			type: [
				String,
				Array,
				Object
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
		highThreshold: {
			type: Number,
			required: !1,
			default: 4
		},
		htmlId: {
			type: String,
			required: !1,
			default: void 0
		},
		icons: {
			type: [
				String,
				Array,
				Object
			],
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => S("a_rate_")
		},
		idPrefix: {
			type: String,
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
		lowThreshold: {
			type: Number,
			required: !1,
			default: 2
		},
		max: {
			type: Number,
			required: !1,
			default: 5,
			validator: (e) => x(e) && e > 0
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
			default: 0
		},
		modelValue: {
			type: [Number, String],
			required: !1,
			default: void 0
		},
		readonly: {
			type: Boolean,
			required: !1
		},
		readonlyDefault: {
			type: String,
			required: !1,
			default: ""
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
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		scoreTemplate: {
			type: String,
			required: !1,
			default: "_A_RATE_SCORE_{{value}}_{{max}}_"
		},
		showScore: {
			type: Boolean,
			required: !1,
			default: !1
		},
		showText: {
			type: Boolean,
			required: !1,
			default: !1
		},
		size: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => [
				"small",
				"large",
				"medium",
				"big"
			].indexOf(e) !== -1
		},
		texts: {
			type: Array,
			required: !1,
			default: () => [
				"_A_RATE_TEXT_1_",
				"_A_RATE_TEXT_2_",
				"_A_RATE_TEXT_3_",
				"_A_RATE_TEXT_4_",
				"_A_RATE_TEXT_5_"
			]
		},
		type: {
			type: String,
			required: !1,
			default: "rate"
		},
		voidIcon: {
			type: String,
			required: !1,
			default: void 0
		},
		color: {
			type: String,
			required: !1,
			default: void 0
		},
		halfIcon: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		hoveredColor: {
			type: String,
			required: !1,
			default: void 0
		},
		icon: {
			type: String,
			required: !1,
			default: void 0
		},
		iconFill: {
			type: String,
			required: !1,
			default: void 0
		},
		rating: {
			type: Number,
			required: !1,
			default: void 0
		},
		text: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	emits: [
		"blur",
		"focus",
		"update:modelValue"
	],
	setup(e, t) {
		let { disabledAttribut: n } = u(e), { attributesToExcludeFromRender: i } = r(e), { componentStyleHide: a } = d(e), { ariaDescribedbyLocal: o, changeModel: s, errorsId: c, helpTextId: v, htmlIdLocal: y, isErrors: b, labelDescriptionId: x, onBlur: S, onFocus: C } = l(e, t), { allowHalfLocal: w, colorsLocal: T, iconsLocal: E, maxLocal: D, sizeLocal: O, voidIconLocal: k } = f(e), { clear: A, hoverValue: j, isHovering: M, setValue: N, step: P, valueDisplayed: F, valueLocal: I, valueMin: L } = h(e, {
			allowHalfLocal: w,
			changeModel: s,
			maxLocal: D
		}), { colorCurrent: R, iconFillCurrent: z, level: B } = m(e, {
			colorsLocal: T,
			iconsLocal: E,
			valueDisplayed: F
		}), { ariaValuetext: V, isScoreVisible: H, isTextVisible: U, scoreExtra: W, textCurrent: G } = _(e, {
			maxLocal: D,
			valueDisplayed: F,
			valueLocal: I
		}), { onClickItem: K, onPointerleave: q, onPointermoveItem: J } = g(e, {
			allowHalfLocal: w,
			hoverValue: j,
			setValue: N,
			valueLocal: I
		}), { onKeydown: Y } = p(e, {
			clear: A,
			hoverValue: j,
			maxLocal: D,
			setValue: N,
			step: P,
			valueLocal: I,
			valueMin: L
		});
		return {
			ariaDescribedbyLocal: o,
			ariaValuetext: V,
			attributesToExcludeFromRender: i,
			colorCurrent: R,
			componentStyleHide: a,
			disabledAttribut: n,
			errorsId: c,
			helpTextId: v,
			htmlIdLocal: y,
			iconFillCurrent: z,
			isErrors: b,
			isHovering: M,
			isScoreVisible: H,
			isTextVisible: U,
			labelDescriptionId: x,
			level: B,
			maxLocal: D,
			onBlur: S,
			onClickItem: K,
			onFocus: C,
			onKeydown: Y,
			onPointerleave: q,
			onPointermoveItem: J,
			scoreExtra: W,
			sizeLocal: O,
			textCurrent: G,
			valueDisplayed: F,
			valueLocal: I,
			voidIconLocal: k
		};
	},
	methods: {
		renderItems({ isInteractive: t }) {
			let n = [];
			for (let r = 0; r < this.maxLocal; r++) {
				let i = Math.min(Math.max(this.valueDisplayed - r, 0), 1) * 100;
				n.push(b("span", {
					key: r,
					class: ["a_rate__item", {
						a_rate__item_full: i === 100,
						a_rate__item_empty: i === 0
					}],
					"aria-hidden": "true",
					onPointermove: t ? (e) => this.onPointermoveItem({
						$event: e,
						index: r
					}) : void 0,
					onClick: t ? (e) => this.onClickItem({
						$event: e,
						index: r
					}) : void 0
				}, [b(e, {
					icon: this.voidIconLocal || v,
					class: "a_rate__icon a_rate__icon_void"
				}), i > 0 && b("span", {
					class: "a_rate__item__fill",
					style: `width: ${i}%;`
				}, [b(e, {
					icon: this.iconFillCurrent || y,
					class: "a_rate__icon a_rate__icon_fill"
				})])]));
			}
			return n;
		},
		renderTexts() {
			return [
				this.isScoreVisible && b(n, {
					class: "a_rate__score",
					tag: "span",
					text: this.scoreTemplate,
					extra: this.scoreExtra,
					alwaysTranslate: this.alwaysTranslate,
					"aria-hidden": "true"
				}),
				this.isTextVisible && b(n, {
					class: "a_rate__text",
					tag: "span",
					text: this.textCurrent,
					extra: this.extra,
					alwaysTranslate: this.alwaysTranslate,
					"aria-hidden": "true"
				}),
				this.text && b(n, {
					class: "a_rate__text",
					tag: "span",
					text: this.text,
					extra: this.extra,
					alwaysTranslate: this.alwaysTranslate
				})
			];
		},
		getClassRate({ isInteractive: e }) {
			return [
				"a_rate",
				`a_rate_level_${this.level}`,
				{
					[`a_rate_${this.sizeLocal}`]: !!this.sizeLocal,
					a_rate_disabled: this.disabled,
					a_rate_readonly: !e,
					a_rate_hovering: this.isHovering,
					a_rate_invalid: this.isErrors
				}
			];
		},
		getStyleRate() {
			let e = {};
			return this.colorCurrent && (e["--a_rate_fill_color_current"] = this.colorCurrent), this.hoveredColor && (e["--a_rate_hover_fill_color"] = this.hoveredColor), e;
		}
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return b(c, {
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
			modelValue: this.valueLocal,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide
		}, () => [b("span", {
			class: this.getClassRate({ isInteractive: !1 }),
			style: this.getStyleRate(),
			role: "img",
			"aria-label": this.ariaValuetext
		}, [b("span", { class: "a_rate__items" }, this.renderItems({ isInteractive: !1 })), ...this.renderTexts()])]);
		let e = !!(this.label || this.labelScreenReader);
		return b("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [b("div", { class: "a_form_element__parent" }, [
			e ? b(s, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				clickLabel: () => this.$refs.rateRef?.focus(),
				extra: this.extra,
				hideFor: !0,
				isError: this.isErrors,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required,
				tag: "div"
			}) : "",
			b(o, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: !1
			}),
			b("div", { class: "a_form_element" }, [b("div", {
				ref: "rateRef",
				id: this.htmlIdLocal,
				class: this.getClassRate({ isInteractive: !0 }),
				style: this.getStyleRate(),
				role: "slider",
				tabindex: this.disabled ? -1 : 0,
				"aria-labelledby": e ? `${this.htmlIdLocal}_label` : void 0,
				"aria-label": e ? void 0 : t({
					placeholder: "_A_RATE_ARIA_LABEL_",
					alwaysTranslate: this.alwaysTranslate
				}),
				"aria-describedby": this.ariaDescribedbyLocal,
				"aria-valuemin": 0,
				"aria-valuemax": this.maxLocal,
				"aria-valuenow": this.valueLocal,
				"aria-valuetext": this.ariaValuetext,
				"aria-disabled": this.disabledAttribut ? "true" : void 0,
				"aria-invalid": this.isErrors ? "true" : void 0,
				onKeydown: this.onKeydown,
				onFocus: this.onFocus,
				onBlur: this.onBlur
			}, [b("span", {
				class: "a_rate__items",
				onPointerleave: this.onPointerleave
			}, this.renderItems({ isInteractive: !0 })), ...this.renderTexts()])]),
			b(a, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && b(i, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
//#endregion
export { C as default };
