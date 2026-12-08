import e from "../../ATranslation/compositionAPI/PlaceholderAPI.js";
import { getPropDefault as t } from "../../plugins/AComponentsPlugin.js";
import n from "../../ASpinner/ASpinner.js";
import { getFloatingProps as r } from "../../compositionAPI/AFloatingAPI.js";
import i from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import a from "../AErrorsText/AErrorsText.js";
import o from "../AFormHelpText/AFormHelpText.js";
import s from "../AFormLabelDescription/AFormLabelDescription.js";
import c from "../ALabel/ALabel.js";
import l from "../AFormReadonly/AFormReadonly.js";
import u from "../AFormElementBtnClear/AFormElementBtnClear.js";
import d from "../compositionApi/UiAPI.js";
import f from "../compositionApi/UiClearButtonAPI.js";
import p from "../compositionApi/UiDisabledAPI.js";
import m from "../compositionApi/UiStyleHideAPI.js";
import "./utils/text.js";
import h, { TEXTS_SUGGESTIONS_DEFAULT as g } from "./compositionAPI/ComboboxAPI.js";
import { renderListboxPopup as _, renderListboxStatus as v } from "./utils/render.js";
import { computed as y, h as b, ref as x } from "vue";
import { uniqueId as S } from "lodash-es";
//#region src/ui/ACombobox/ACombobox.js
var C = (e, n, r) => ({
	type: e,
	required: !1,
	default: () => t({
		componentName: "ACombobox",
		propName: n,
		defaultValue: r
	})
}), w = g, T = {
	name: "ACombobox",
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
			default: () => []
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
		filterCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		filterMode: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ACombobox",
				propName: "filterMode",
				defaultValue: "contains"
			}),
			validator: (e) => ["contains", "startsWith"].indexOf(e) !== -1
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
			default: () => S("a_combobox_")
		},
		ignoreDiacritics: C(Boolean, "ignoreDiacritics", !0),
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
		inBody: C(Boolean, "inBody", !0),
		...r({
			componentName: "ACombobox",
			floatingOffset: 4,
			floatingShift: {
				use: !0,
				padding: 8
			}
		}),
		inlineAutocomplete: C(Boolean, "inlineAutocomplete", !1),
		inputClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		isBottomSheetOnMobile: C(Boolean, "isBottomSheetOnMobile", !0),
		isClearButton: C(Boolean, "isClearButton", !0),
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
		keyDisabled: {
			type: String,
			required: !1,
			default: void 0
		},
		keyGroup: {
			type: String,
			required: !1,
			default: void 0
		},
		keyId: {
			type: String,
			required: !1,
			default: "id"
		},
		keyLabel: {
			type: String,
			required: !1,
			default: "label"
		},
		keyLabelCallback: {
			type: Function,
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
		maxItems: C(Number, "maxItems", 10),
		minLength: C(Number, "minLength", 1),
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
		openOnFocus: C(Boolean, "openOnFocus", !1),
		placeholder: {
			type: String,
			required: !1,
			default: void 0
		},
		popperContainerId: {
			type: String,
			required: !1,
			default: "a_tooltip_container"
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
		searchApiKey: C(String, "searchApiKey", "search"),
		searchTimeout: C(Number, "searchTimeout", 300),
		texts: C(Object, "texts", {}),
		translateData: {
			type: Boolean,
			required: !1
		},
		type: {
			type: String,
			required: !1,
			default: "combobox"
		},
		url: {
			type: String,
			required: !1,
			default: void 0
		},
		urlParams: {
			type: Object,
			required: !1,
			default: void 0
		},
		urlTemplateData: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		zIndex: C([Number, String], "zIndex", void 0)
	},
	emits: ["select", "update:modelValue"],
	setup(t, n) {
		let { disabledAttribut: r } = p(t), { placeholderAttributes: a } = e(t), { attributesToExcludeFromRender: o } = i(t), { componentStyleHide: s } = m(t), { ariaDescribedbyLocal: c, changeModel: l, clearModel: u, errorsId: g, helpTextId: _, htmlIdLocal: v, isErrors: b, isModel: S, labelDescriptionId: C } = d(t, n), { isClearButtonLocal: T } = f(t, { isModel: S }), E = x(void 0), D = y(() => ({
			...w,
			...t.texts
		})), O = h(t, n, {
			changeModel: l,
			htmlIdLocal: v,
			inputRef: E,
			textsLocal: D
		}), k = () => {
			u(), O.close();
		};
		return {
			placeholderAttributes: a,
			...O,
			ariaDescribedbyLocal: c,
			attributesToExcludeFromRender: o,
			clear: k,
			componentStyleHide: s,
			disabledAttribut: r,
			errorsId: g,
			helpTextId: _,
			htmlIdLocal: v,
			inputRef: E,
			isClearButtonLocal: T,
			isErrors: b,
			labelDescriptionId: C
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return b(l, {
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
			modelValue: this.modelValue,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide
		});
		let e = `${this.htmlIdLocal}_listbox`, t = !!(this.label || this.labelScreenReader);
		return b("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [b("div", { class: ["a_form_element__parent", { a_form_element__parent_not_empty: !!this.modelValue }] }, [
			t && b(c, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				isError: this.isErrors,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required
			}),
			b(s, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: !1
			}),
			b("div", { class: "a_form_element a_combobox" }, [
				b("input", {
					ref: "inputRef",
					id: this.htmlIdLocal,
					role: "combobox",
					type: "text",
					class: [
						"a_form_control a_combobox__input",
						{
							a_form_control_invalid: this.isErrors,
							a_combobox__input_clear: this.isClearButtonLocal
						},
						this.inputClass
					],
					value: this.inputValue,
					...this.placeholderAttributes,
					disabled: this.disabledAttribut,
					autocomplete: "off",
					"aria-activedescendant": this.activeId,
					"aria-autocomplete": this.inlineAutocomplete ? "both" : "list",
					"aria-controls": e,
					"aria-describedby": this.ariaDescribedbyLocal,
					"aria-expanded": this.isListVisible ? "true" : "false",
					"aria-invalid": this.isErrors ? "true" : void 0,
					"aria-required": this.required ? "true" : void 0,
					...this.inputAttributes,
					onBlur: this.onBlur,
					onFocus: this.onFocus,
					onInput: this.onInput,
					onKeydown: this.onKeydown
				}),
				(this.loading || this.isClearButtonLocal) && b("div", { class: "a_form_control__actions a_combobox__actions" }, [this.loading && b(n, {
					class: "a_spinner_small",
					"aria-hidden": "true"
				}), this.isClearButtonLocal && b(u, {
					alwaysTranslate: this.alwaysTranslate,
					disabled: this.disabled,
					onClear: this.clear
				})]),
				_(this, {
					listboxId: e,
					hasLabel: t
				}),
				v(this)
			]),
			b(o, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && b(a, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
//#endregion
export { w as TEXTS_DEFAULT, T as default };
