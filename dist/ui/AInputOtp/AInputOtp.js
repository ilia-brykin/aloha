import { getTranslatedText as e } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import t from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import n from "../AErrorsText/AErrorsText.js";
import r from "../AFormHelpText/AFormHelpText.js";
import i from "../AFormLabelDescription/AFormLabelDescription.js";
import a from "../ALabel/ALabel.js";
import o from "../AFormReadonly/AFormReadonly.js";
import s from "../compositionApi/UiAPI.js";
import c from "../compositionApi/UiDisabledAPI.js";
import l from "../compositionApi/UiStyleHideAPI.js";
import u from "./compositionAPI/AttributesAPI.js";
import d from "./compositionAPI/CharsAPI.js";
import f from "./compositionAPI/FocusAPI.js";
import p from "./compositionAPI/InputAPI.js";
import m from "./compositionAPI/KeyboardAPI.js";
import h from "./compositionAPI/ReadonlyAPI.js";
import g from "./compositionAPI/SeparatorAPI.js";
import { h as _ } from "vue";
import { isInteger as v, uniqueId as y } from "lodash-es";
//#region src/ui/AInputOtp/AInputOtp.js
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
	setup(e, n) {
		let { disabledAttribut: r } = c(e), { attributesToExcludeFromRender: i } = t(e), { componentStyleHide: a } = l(e), { ariaDescribedbyLocal: o, changeModel: _, errorsId: v, helpTextId: y, htmlIdLocal: b, isErrors: x, isModel: S, labelDescriptionId: C } = s(e, n), { charsLocal: w, clearChar: T, indexes: E, indexFirstEmpty: D, isComplete: O, setText: k } = d(e, n, { changeModel: _ }), { blur: A, clickLabel: j, focus: M, focusInput: N, onBlurInput: P, onFocusInput: F, rootRef: I, setInputRef: L } = f(e, n, { indexFirstEmpty: D }), { onInput: R, onPaste: z } = p(e, {
			charsLocal: w,
			clearChar: T,
			focusInput: N,
			setText: k
		}), { onKeydown: B } = m(e, {
			charsLocal: w,
			clearChar: T,
			focusInput: N
		}), { classLocal: V, getAutocomplete: H, inputmodeLocal: U, typeLocal: W } = u(e), { getSeparator: G } = g(e, n), { modelValueReadonly: K } = h(e);
		return n.expose({
			blur: A,
			focus: M
		}), {
			ariaDescribedbyLocal: o,
			attributesToExcludeFromRender: i,
			charsLocal: w,
			classLocal: V,
			clickLabel: j,
			componentStyleHide: a,
			disabledAttribut: r,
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
		if (this.readonly) return _(o, {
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
		let t = !!(this.label || this.labelScreenReader), s = [];
		return this.indexes.forEach((t) => {
			s.push(_("input", {
				ref: (e) => this.setInputRef({
					element: e,
					index: t
				}),
				key: `${this.htmlIdLocal}_${t}`,
				id: t === 0 ? this.htmlIdLocal : `${this.htmlIdLocal}_${t}`,
				value: this.charsLocal[t] || "",
				type: this.typeLocal,
				inputmode: this.inputmodeLocal,
				autocomplete: this.getAutocomplete({ index: t }),
				autocapitalize: "off",
				spellcheck: !1,
				placeholder: this.placeholder,
				class: [
					"a_form_control a_input_otp__cell",
					this.inputClass,
					{
						a_form_control_invalid: this.isErrors,
						a_input_otp__cell_filled: !!this.charsLocal[t]
					}
				],
				disabled: this.disabledAttribut,
				"aria-label": e({
					placeholder: "_A_INPUT_OTP_CHAR_{{index}}_{{length}}_",
					alwaysTranslate: this.alwaysTranslate,
					extra: {
						index: t + 1,
						length: this.length
					}
				}),
				"aria-required": this.required ? "true" : void 0,
				"aria-invalid": this.isErrors ? "true" : void 0,
				"aria-describedby": this.ariaDescribedbyLocal,
				...this.inputAttributes,
				onInput: (e) => this.onInput({
					$event: e,
					index: t
				}),
				onKeydown: (e) => this.onKeydown({
					$event: e,
					index: t
				}),
				onPaste: (e) => this.onPaste({
					$event: e,
					index: t
				}),
				onFocus: this.onFocusInput,
				onBlur: this.onBlurInput
			}));
			let n = this.getSeparator({ index: t });
			n && s.push(_("span", {
				key: `${this.htmlIdLocal}_separator_${t}`,
				class: "a_input_otp__separator",
				"aria-hidden": "true"
			}, n));
		}), _("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [_("div", { class: ["a_form_element__parent", { a_form_element__parent_not_empty: this.isModel }] }, [
			t ? _(a, {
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
			_(i, {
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
				"aria-labelledby": t ? `${this.htmlIdLocal}_label` : void 0,
				"aria-describedby": this.ariaDescribedbyLocal
			}, s)]),
			_(r, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && _(n, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
//#endregion
export { b as default };
