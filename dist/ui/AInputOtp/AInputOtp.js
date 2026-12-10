import e from "../AErrorsText/AErrorsText.js";
import t from "../AFormHelpText/AFormHelpText.js";
import n from "../AFormLabelDescription/AFormLabelDescription.js";
import r from "../AFormReadonly/AFormReadonly.js";
import i from "../ALabel/ALabel.js";
import a from "./compositionAPI/AttributesAPI.js";
import o from "./compositionAPI/CharsAPI.js";
import s from "./compositionAPI/FocusAPI.js";
import c from "./compositionAPI/InputAPI.js";
import l from "./compositionAPI/KeyboardAPI.js";
import u from "./compositionAPI/ReadonlyAPI.js";
import d from "./compositionAPI/SeparatorAPI.js";
import f from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import p from "../compositionApi/UiAPI.js";
import m from "../compositionApi/UiDisabledAPI.js";
import h from "../compositionApi/UiStyleHideAPI.js";
import { getTranslatedText as g } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { h as _ } from "vue";
import { isInteger as v, uniqueId as y } from "lodash-es";
// src/ui/AInputOtp/AInputOtp.js
var b = {
	name: "AInputOtp",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		autocomplete: {
			type: String,
			required: !1,
			default: "one-time-code"
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		charType: {
			type: String,
			required: !1,
			default: "numeric",
			validator: (e) => [
				"numeric",
				"alphanumeric",
				"any"
			].indexOf(e) !== -1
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
		htmlId: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => y("a_input_otp_")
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
		inputmode: {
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
		isUppercase: {
			type: Boolean,
			required: !1,
			default: !1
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
		length: {
			type: Number,
			required: !1,
			default: 6,
			validator: (e) => v(e) && e > 0
		},
		mask: {
			type: Boolean,
			required: !1,
			default: !1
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
			required: !1,
			default: void 0
		},
		placeholder: {
			type: String,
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
		readonlyMaskSymbol: {
			type: String,
			required: !1,
			default: "*"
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
		separator: {
			type: [String, Function],
			required: !1,
			default: void 0
		},
		size: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => ["small", "large"].indexOf(e) !== -1
		},
		type: {
			type: String,
			required: !1,
			default: "otp"
		},
		validator: {
			type: Function,
			required: !1,
			default: void 0
		},
		variant: {
			type: String,
			required: !1,
			default: "outlined",
			validator: (e) => [
				"outlined",
				"filled",
				"underlined"
			].indexOf(e) !== -1
		}
	},
	emits: [
		"blur",
		"finish",
		"focus",
		"update:modelValue"
	],
	setup(e, t) {
		let { disabledAttribut: n } = m(e), { attributesToExcludeFromRender: r } = f(e), { componentStyleHide: i } = h(e), { ariaDescribedbyLocal: g, changeModel: _, errorsId: v, helpTextId: y, htmlIdLocal: b, isErrors: x, isModel: S, labelDescriptionId: C } = p(e, t), { charsLocal: w, clearChar: T, indexes: E, indexFirstEmpty: D, isComplete: O, setText: k } = o(e, t, { changeModel: _ }), { blur: A, clickLabel: j, focus: M, focusInput: N, onBlurInput: P, onFocusInput: F, rootRef: I, setInputRef: L } = s(e, t, { indexFirstEmpty: D }), { onInput: R, onPaste: z } = c(e, {
			charsLocal: w,
			clearChar: T,
			focusInput: N,
			setText: k
		}), { onKeydown: B } = l(e, {
			charsLocal: w,
			clearChar: T,
			focusInput: N
		}), { classLocal: V, getAutocomplete: H, inputmodeLocal: U, typeLocal: W } = a(e), { getSeparator: G } = d(e, t), { modelValueReadonly: K } = u(e);
		return t.expose({
			blur: A,
			focus: M
		}), {
			ariaDescribedbyLocal: g,
			attributesToExcludeFromRender: r,
			charsLocal: w,
			classLocal: V,
			clickLabel: j,
			componentStyleHide: i,
			disabledAttribut: n,
			errorsId: v,
			getAutocomplete: H,
			getSeparator: G,
			helpTextId: y,
			htmlIdLocal: b,
			indexes: E,
			inputmodeLocal: U,
			isComplete: O,
			isErrors: x,
			isModel: S,
			labelDescriptionId: C,
			modelValueReadonly: K,
			onBlurInput: P,
			onFocusInput: F,
			onInput: R,
			onKeydown: B,
			onPaste: z,
			rootRef: I,
			setInputRef: L,
			typeLocal: W
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return _(r, {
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
			style: this.componentStyleHide
		});
		let a = !!(this.label || this.labelScreenReader), o = [];
		return this.indexes.forEach((e) => {
			o.push(_("input", {
				ref: (t) => this.setInputRef({
					element: t,
					index: e
				}),
				key: `${this.htmlIdLocal}_${e}`,
				id: e === 0 ? this.htmlIdLocal : `${this.htmlIdLocal}_${e}`,
				value: this.charsLocal[e] || "",
				type: this.typeLocal,
				inputmode: this.inputmodeLocal,
				autocomplete: this.getAutocomplete({ index: e }),
				autocapitalize: "off",
				spellcheck: !1,
				placeholder: this.placeholder,
				class: [
					"a_form_control a_input_otp__cell",
					this.inputClass,
					{
						a_form_control_invalid: this.isErrors,
						a_input_otp__cell_filled: !!this.charsLocal[e]
					}
				],
				disabled: this.disabledAttribut,
				"aria-label": g({
					placeholder: "_A_INPUT_OTP_CHAR_{{index}}_{{length}}_",
					alwaysTranslate: this.alwaysTranslate,
					extra: {
						index: e + 1,
						length: this.length
					}
				}),
				"aria-required": this.required ? "true" : void 0,
				"aria-invalid": this.isErrors ? "true" : void 0,
				"aria-describedby": this.ariaDescribedbyLocal,
				...this.inputAttributes,
				onInput: (t) => this.onInput({
					$event: t,
					index: e
				}),
				onKeydown: (t) => this.onKeydown({
					$event: t,
					index: e
				}),
				onPaste: (t) => this.onPaste({
					$event: t,
					index: e
				}),
				onFocus: this.onFocusInput,
				onBlur: this.onBlurInput
			}));
			let t = this.getSeparator({ index: e });
			t && o.push(_("span", {
				key: `${this.htmlIdLocal}_separator_${e}`,
				class: "a_input_otp__separator",
				"aria-hidden": "true"
			}, t));
		}), _("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [_("div", { class: ["a_form_element__parent", { a_form_element__parent_not_empty: this.isModel }] }, [
			a ? _(i, {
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
			_(n, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: !1
			}),
			_("div", { class: "a_form_element" }, [_("div", {
				ref: "rootRef",
				class: [this.classLocal, {
					a_input_otp_disabled: this.disabled,
					a_input_otp_complete: this.isComplete
				}],
				role: "group",
				"aria-labelledby": a ? `${this.htmlIdLocal}_label` : void 0,
				"aria-describedby": this.ariaDescribedbyLocal
			}, o)]),
			_(t, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && _(e, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
export { b as default };
