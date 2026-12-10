import e from "../AErrorsText/AErrorsText.js";
import t from "../AFormHelpText/AFormHelpText.js";
import n from "../AFormLabelDescription/AFormLabelDescription.js";
import r from "../AFormReadonly/AFormReadonly.js";
import i from "../../AIcon/AIcon.js";
import a from "../ALabel/ALabel.js";
import o from "../../ATranslation/ATranslation.js";
import s from "./compositionAPI/DeprecatedAPI.js";
import c from "./compositionAPI/KeyboardAPI.js";
import l from "./compositionAPI/LevelAPI.js";
import u from "./compositionAPI/ModelAPI.js";
import d from "./compositionAPI/PointerAPI.js";
import f from "./compositionAPI/TextAPI.js";
import p from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import m from "../compositionApi/UiAPI.js";
import h from "../compositionApi/UiDisabledAPI.js";
import g from "../compositionApi/UiStyleHideAPI.js";
import { getTranslatedText as _ } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import "./utils/icons.js";
import { h as v } from "vue";
import { isInteger as y, uniqueId as b } from "lodash-es";
// src/ui/ARate/ARate.js
var x = {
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
			default: () => b("a_rate_")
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
			validator: (e) => y(e) && e > 0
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
		let { disabledAttribut: n } = h(e), { attributesToExcludeFromRender: r } = p(e), { componentStyleHide: i } = g(e), { ariaDescribedbyLocal: a, changeModel: o, errorsId: _, helpTextId: v, htmlIdLocal: y, isErrors: b, labelDescriptionId: x, onBlur: S, onFocus: C } = m(e, t), { allowHalfLocal: w, colorsLocal: T, iconsLocal: E, maxLocal: D, sizeLocal: O, voidIconLocal: k } = s(e), { clear: A, hoverValue: j, isHovering: M, setValue: N, step: P, valueDisplayed: F, valueLocal: I, valueMin: L } = u(e, {
			allowHalfLocal: w,
			changeModel: o,
			maxLocal: D
		}), { colorCurrent: R, iconFillCurrent: z, level: B } = l(e, {
			colorsLocal: T,
			iconsLocal: E,
			valueDisplayed: F
		}), { ariaValuetext: V, isScoreVisible: H, isTextVisible: U, scoreExtra: W, textCurrent: G } = f(e, {
			maxLocal: D,
			valueDisplayed: F,
			valueLocal: I
		}), { onClickItem: K, onPointerleave: q, onPointermoveItem: J } = d(e, {
			allowHalfLocal: w,
			hoverValue: j,
			setValue: N,
			valueLocal: I
		}), { onKeydown: Y } = c(e, {
			clear: A,
			hoverValue: j,
			maxLocal: D,
			setValue: N,
			step: P,
			valueLocal: I,
			valueMin: L
		});
		return {
			ariaDescribedbyLocal: a,
			ariaValuetext: V,
			attributesToExcludeFromRender: r,
			colorCurrent: R,
			componentStyleHide: i,
			disabledAttribut: n,
			errorsId: _,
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
		renderItems({ isInteractive: e }) {
			let t = [];
			for (let n = 0; n < this.maxLocal; n++) {
				let r = Math.min(Math.max(this.valueDisplayed - n, 0), 1) * 100;
				t.push(v("span", {
					key: n,
					class: ["a_rate__item", {
						a_rate__item_full: r === 100,
						a_rate__item_empty: r === 0
					}],
					"aria-hidden": "true",
					onPointermove: e ? (e) => this.onPointermoveItem({
						$event: e,
						index: n
					}) : void 0,
					onClick: e ? (e) => this.onClickItem({
						$event: e,
						index: n
					}) : void 0
				}, [v(i, {
					icon: this.voidIconLocal || "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n  <path d=\"M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z\"/>\n</svg>",
					class: "a_rate__icon a_rate__icon_void"
				}), r > 0 && v("span", {
					class: "a_rate__item__fill",
					style: `width: ${r}%;`
				}, [v(i, {
					icon: this.iconFillCurrent || "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n  <path d=\"M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z\"/>\n</svg>",
					class: "a_rate__icon a_rate__icon_fill"
				})])]));
			}
			return t;
		},
		renderTexts() {
			return [
				this.isScoreVisible && v(o, {
					class: "a_rate__score",
					tag: "span",
					text: this.scoreTemplate,
					extra: this.scoreExtra,
					alwaysTranslate: this.alwaysTranslate,
					"aria-hidden": "true"
				}),
				this.isTextVisible && v(o, {
					class: "a_rate__text",
					tag: "span",
					text: this.textCurrent,
					extra: this.extra,
					alwaysTranslate: this.alwaysTranslate,
					"aria-hidden": "true"
				}),
				this.text && v(o, {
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
		if (this.readonly) return v(r, {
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
		}, () => [v("span", {
			class: this.getClassRate({ isInteractive: !1 }),
			style: this.getStyleRate(),
			role: "img",
			"aria-label": this.ariaValuetext
		}, [v("span", { class: "a_rate__items" }, this.renderItems({ isInteractive: !1 })), ...this.renderTexts()])]);
		let i = !!(this.label || this.labelScreenReader);
		return v("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [v("div", { class: "a_form_element__parent" }, [
			i ? v(a, {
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
			v(n, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: !1
			}),
			v("div", { class: "a_form_element" }, [v("div", {
				ref: "rateRef",
				id: this.htmlIdLocal,
				class: this.getClassRate({ isInteractive: !0 }),
				style: this.getStyleRate(),
				role: "slider",
				tabindex: this.disabled ? -1 : 0,
				"aria-labelledby": i ? `${this.htmlIdLocal}_label` : void 0,
				"aria-label": i ? void 0 : _({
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
			}, [v("span", {
				class: "a_rate__items",
				onPointerleave: this.onPointerleave
			}, this.renderItems({ isInteractive: !0 })), ...this.renderTexts()])]),
			v(t, {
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
		])]);
	}
};
export { x as default };
