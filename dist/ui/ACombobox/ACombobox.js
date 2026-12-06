import e from "../../ATranslation/compositionAPI/PlaceholderAPI.js";
import { getPropDefault as t } from "../../plugins/AComponentsPlugin.js";
import n from "../../ASpinner/ASpinner.js";
import r from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import i from "../AErrorsText/AErrorsText.js";
import a from "../AFormHelpText/AFormHelpText.js";
import o from "../AFormLabelDescription/AFormLabelDescription.js";
import s from "../ALabel/ALabel.js";
import c from "../AFormReadonly/AFormReadonly.js";
import l from "../AFormElementBtnClear/AFormElementBtnClear.js";
import u from "../compositionApi/UiAPI.js";
import d from "../compositionApi/UiClearButtonAPI.js";
import f from "../compositionApi/UiDisabledAPI.js";
import p from "../compositionApi/UiStyleHideAPI.js";
import "./utils/text.js";
import m, { TEXTS_SUGGESTIONS_DEFAULT as h } from "./compositionAPI/ComboboxAPI.js";
import { renderListboxPopup as g, renderListboxStatus as _ } from "./utils/render.js";
import { computed as v, h as y, ref as b } from "vue";
import { uniqueId as x } from "lodash-es";
//#region src/ui/ACombobox/ACombobox.js
var S = (e, n, r) => ({
	type: e,
	required: !1,
	default: () => t({
		componentName: "ACombobox",
		propName: n,
		defaultValue: r
	})
}), C = h, w = {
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
			default: () => x("a_combobox_")
		},
		ignoreDiacritics: S(Boolean, "ignoreDiacritics", !0),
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
		inBody: S(Boolean, "inBody", !0),
		isCloseByButtonInvisibleInViewport: S(Boolean, "isCloseByButtonInvisibleInViewport", !0),
		inlineAutocomplete: S(Boolean, "inlineAutocomplete", !1),
		inputClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		isBottomSheetOnMobile: S(Boolean, "isBottomSheetOnMobile", !0),
		isClearButton: S(Boolean, "isClearButton", !0),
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
		maxItems: S(Number, "maxItems", 10),
		minLength: S(Number, "minLength", 1),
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
		openOnFocus: S(Boolean, "openOnFocus", !1),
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
		searchApiKey: S(String, "searchApiKey", "search"),
		searchTimeout: S(Number, "searchTimeout", 300),
		texts: S(Object, "texts", {}),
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
		zIndex: S([Number, String], "zIndex", void 0)
	},
	emits: ["select", "update:modelValue"],
	setup(t, n) {
		let { disabledAttribut: i } = f(t), { placeholderAttributes: a } = e(t), { attributesToExcludeFromRender: o } = r(t), { componentStyleHide: s } = p(t), { ariaDescribedbyLocal: c, changeModel: l, clearModel: h, errorsId: g, helpTextId: _, htmlIdLocal: y, isErrors: x, isModel: S, labelDescriptionId: w } = u(t, n), { isClearButtonLocal: T } = d(t, { isModel: S }), E = b(void 0), D = v(() => ({
			...C,
			...t.texts
		})), O = m(t, n, {
			changeModel: l,
			htmlIdLocal: y,
			inputRef: E,
			textsLocal: D
		}), k = () => {
			h(), O.close();
		};
		return {
			placeholderAttributes: a,
			...O,
			ariaDescribedbyLocal: c,
			attributesToExcludeFromRender: o,
			clear: k,
			componentStyleHide: s,
			disabledAttribut: i,
			errorsId: g,
			helpTextId: _,
			htmlIdLocal: y,
			inputRef: E,
			isClearButtonLocal: T,
			isErrors: x,
			labelDescriptionId: w
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return y(c, {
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
		return y("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [y("div", { class: ["a_form_element__parent", { a_form_element__parent_not_empty: !!this.modelValue }] }, [
			t && y(s, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				isError: this.isErrors,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required
			}),
			y(o, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: !1
			}),
			y("div", { class: "a_form_element a_combobox" }, [
				y("input", {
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
				(this.loading || this.isClearButtonLocal) && y("div", { class: "a_form_control__actions a_combobox__actions" }, [this.loading && y(n, {
					class: "a_spinner_small",
					"aria-hidden": "true"
				}), this.isClearButtonLocal && y(l, {
					alwaysTranslate: this.alwaysTranslate,
					disabled: this.disabled,
					onClear: this.clear
				})]),
				g(this, {
					listboxId: e,
					hasLabel: t
				}),
				_(this)
			]),
			y(a, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && y(i, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
//#endregion
export { C as TEXTS_DEFAULT, w as default };
