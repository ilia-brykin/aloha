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
import { getVirtualProps as h } from "../../compositionAPI/VirtualListAPI.js";
import g, { TEXTS_SUGGESTIONS_DEFAULT as _ } from "./compositionAPI/ComboboxAPI.js";
import { renderListboxPopup as v, renderListboxStatus as y } from "./utils/render.js";
import { computed as b, h as x, ref as S } from "vue";
import { uniqueId as C } from "lodash-es";
//#region src/ui/ACombobox/ACombobox.js
var w = (e, n, r) => ({
	type: e,
	required: !1,
	default: () => t({
		componentName: "ACombobox",
		propName: n,
		defaultValue: r
	})
}), T = _, E = {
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
			default: () => C("a_combobox_")
		},
		ignoreDiacritics: w(Boolean, "ignoreDiacritics", !0),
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
		inBody: w(Boolean, "inBody", !0),
		...r({
			componentName: "ACombobox",
			floatingOffset: 4,
			floatingShift: {
				use: !0,
				padding: 8
			}
		}),
		inlineAutocomplete: w(Boolean, "inlineAutocomplete", !1),
		inputClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		isBottomSheetOnMobile: w(Boolean, "isBottomSheetOnMobile", !0),
		isClearButton: w(Boolean, "isClearButton", !0),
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
		maxItems: w(Number, "maxItems", 10),
		minLength: w(Number, "minLength", 1),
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
		openOnFocus: w(Boolean, "openOnFocus", !1),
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
		searchApiKey: w(String, "searchApiKey", "search"),
		searchTimeout: w(Number, "searchTimeout", 300),
		texts: w(Object, "texts", {}),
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
		zIndex: w([Number, String], "zIndex", void 0),
		...h({ componentName: "ACombobox" })
	},
	emits: ["select", "update:modelValue"],
	setup(t, n) {
		let { disabledAttribut: r } = p(t), { placeholderAttributes: a } = e(t), { attributesToExcludeFromRender: o } = i(t), { componentStyleHide: s } = m(t), { ariaDescribedbyLocal: c, changeModel: l, clearModel: u, errorsId: h, helpTextId: _, htmlIdLocal: v, isErrors: y, isModel: x, labelDescriptionId: C } = d(t, n), { isClearButtonLocal: w } = f(t, { isModel: x }), E = S(void 0), D = b(() => ({
			...T,
			...t.texts
		})), O = g(t, n, {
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
			errorsId: h,
			helpTextId: _,
			htmlIdLocal: v,
			inputRef: E,
			isClearButtonLocal: w,
			isErrors: y,
			labelDescriptionId: C
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return x(l, {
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
		return x("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [x("div", { class: ["a_form_element__parent", { a_form_element__parent_not_empty: !!this.modelValue }] }, [
			t && x(c, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				isError: this.isErrors,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required
			}),
			x(s, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: !1
			}),
			x("div", { class: "a_form_element a_combobox" }, [
				x("input", {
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
				(this.loading || this.isClearButtonLocal) && x("div", { class: "a_form_control__actions a_combobox__actions" }, [this.loading && x(n, {
					class: "a_spinner_small",
					"aria-hidden": "true"
				}), this.isClearButtonLocal && x(u, {
					alwaysTranslate: this.alwaysTranslate,
					disabled: this.disabled,
					onClear: this.clear
				})]),
				v(this, {
					listboxId: e,
					hasLabel: t
				}),
				y(this)
			]),
			x(o, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && x(a, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
//#endregion
export { T as TEXTS_DEFAULT, E as default };
