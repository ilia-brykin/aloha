import e from "../../directives/ASafeHtml.js";
import t from "../../ATranslation/ATranslation.js";
import n from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import r from "../../AElement/AElement.js";
import i from "../AErrorsText/AErrorsText.js";
import a from "../AFormHelpText/AFormHelpText.js";
import o from "../AFormLabelDescription/AFormLabelDescription.js";
import s from "../ALabel/ALabel.js";
import c from "../AFormReadonly/AFormReadonly.js";
import l from "../compositionApi/UiAPI.js";
import u from "../compositionApi/UiDisabledAPI.js";
import d from "../compositionApi/UiStyleHideAPI.js";
import f from "./compositionAPI/HeightAPI.js";
import p from "./compositionAPI/JsonAPI.js";
import m from "./compositionAPI/ReadonlyAPI.js";
import { h, withDirectives as g } from "vue";
import { uniqueId as _ } from "lodash-es";
//#region src/ui/AJson/AJson.js
var v = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-arrow-repeat\" viewBox=\"0 0 16 16\">\n  <path d=\"M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41m-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9\"/>\n  <path fill-rule=\"evenodd\" d=\"M8 3c-1.552 0-2.94.707-3.857 1.818a.5.5 0 1 1-.771-.636A6.002 6.002 0 0 1 13.917 7H12.9A5 5 0 0 0 8 3M3.1 9a5.002 5.002 0 0 0 8.757 2.182.5.5 0 1 1 .771.636A6.002 6.002 0 0 1 2.083 9z\"/>\n</svg>", y = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-braces\" viewBox=\"0 0 16 16\">\n  <path d=\"M2.114 8.063V7.9c1.005-.102 1.497-.615 1.497-1.6V4.503c0-1.094.39-1.538 1.354-1.538h.273V2h-.376C3.25 2 2.49 2.759 2.49 4.352v1.524c0 1.094-.376 1.456-1.49 1.456v1.299c1.114 0 1.49.362 1.49 1.456v1.524c0 1.593.759 2.352 2.372 2.352h.376v-.964h-.273c-.964 0-1.354-.444-1.354-1.538V9.663c0-.984-.492-1.497-1.497-1.6M13.886 7.9v.163c-1.005.103-1.497.616-1.497 1.6v1.798c0 1.094-.39 1.538-1.354 1.538h-.273v.964h.376c1.613 0 2.372-.759 2.372-2.352v-1.524c0-1.094.376-1.456 1.49-1.456V7.332c-1.114 0-1.49-.362-1.49-1.456V4.352C13.51 2.759 12.75 2 11.138 2h-.376v.964h.273c.964 0 1.354.444 1.354 1.538V6.3c0 .984.492 1.497 1.497 1.6\"/>\n</svg>", b = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-trash\" viewBox=\"0 0 16 16\">\n  <path d=\"M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z\"/>\n  <path d=\"M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z\"/>\n</svg>", x = {
	name: "AJson",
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
		heightCss: {
			type: String,
			required: !1,
			default: "400px;"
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
		id: {
			type: [String, Number],
			required: !1,
			default: () => _("a_json_")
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
			default: void 0
		},
		modelValue: {
			type: [
				String,
				Number,
				Object,
				Array,
				Boolean
			],
			required: !1,
			default: void 0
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
			default: void 0
		}
	},
	emits: [
		"blur",
		"focus",
		"update:modelValue"
	],
	setup(e, t) {
		let { disabledAttribut: r } = u(e), { attributesToExcludeFromRender: i } = n(e), { componentStyleHide: a } = d(e), { ariaDescribedbyLocal: o, changeModel: s, errorsId: c, helpTextId: h, htmlIdLocal: g, isErrors: _, isModel: v, labelDescriptionId: y, onBlur: b, onFocus: x } = l(e, t), { styleHeight: S, styleMaxHeight: C } = f(e), { clearModel: w, formatJson: T, initialValue: E, initInitialValue: D, jsonString: O, jsonStringInput: k, JSONtoString: A, onInput: j, parseError: M, resetModel: N } = p(e, { changeModel: s }), { modelValueReadonly: P } = m(e);
		return D(), A(), {
			ariaDescribedbyLocal: o,
			attributesToExcludeFromRender: i,
			changeModel: s,
			clearModel: w,
			componentStyleHide: a,
			disabledAttribut: r,
			errorsId: c,
			formatJson: T,
			helpTextId: h,
			htmlIdLocal: g,
			initialValue: E,
			initInitialValue: D,
			isErrors: _,
			isModel: v,
			jsonString: O,
			jsonStringInput: k,
			JSONtoString: A,
			labelDescriptionId: y,
			modelValueReadonly: P,
			onBlur: b,
			onFocus: x,
			onInput: j,
			parseError: M,
			resetModel: N,
			styleHeight: S,
			styleMaxHeight: C
		};
	},
	render() {
		return this.isRender ? this.readonly ? h(c, {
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
			style: this.componentStyleHide,
			type: "json",
			valueClass: "a_code_content",
			valueTag: "pre"
		}) : h("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			type: void 0,
			...this.attributesToExcludeFromRender
		}, [h("div", { class: ["a_form_element__parent", { a_form_element__parent_not_empty: this.isModel }] }, [
			this.label || this.labelScreenReader ? h(s, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				isError: this.isErrors,
				isLabelFloat: !1,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required
			}) : "",
			h(o, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra
			}),
			h("div", { class: "a_columns a_columns_count_12" }, [h("div", { class: "a_column a_column_6 a_column_12_touch" }, [
				h("div", { class: "a_d_flex a_justify_content_between" }, [h(s, {
					id: this.htmlIdLocal,
					alwaysTranslate: this.alwaysTranslate,
					extra: this.extra,
					idSuffix: "_input",
					isError: this.isErrors,
					isLabelFloat: !1,
					label: "_A_JSON_INPUT_"
				}), h("div", {
					class: "a_btn_group",
					role: "group"
				}, [
					h(r, {
						class: ["a_btn", {
							a_btn_transparent_info: !this.parseError,
							a_btn_transparent_dark: this.parseError
						}],
						disabled: !!this.parseError,
						iconLeft: y,
						textScreenReader: "_A_JSON_FORMAT_INPUT_",
						title: "_A_JSON_FORMAT_INPUT_",
						type: "button",
						onClick: this.formatJson
					}),
					h(r, {
						class: "a_btn a_btn_transparent_warning",
						iconLeft: v,
						textScreenReader: "_A_JSON_RESET_INPUT_",
						title: "_A_JSON_RESET_INPUT_",
						type: "button",
						onClick: this.JSONtoString
					}),
					h(r, {
						class: "a_btn a_btn_transparent_danger",
						iconLeft: b,
						textScreenReader: "_A_JSON_DISCARD_ALL_CHANGES_",
						title: "_A_JSON_DISCARD_ALL_CHANGES_",
						type: "button",
						onClick: this.resetModel
					})
				])]),
				h("div", { class: "a_form_element a_form_element_textarea" }, [h("textarea", {
					ref: "textareaRef",
					id: this.htmlIdLocal,
					style: this.styleHeight,
					value: this.jsonStringInput,
					"aria-describedby": this.ariaDescribedbyLocal,
					"aria-invalid": this.isErrors,
					"aria-required": this.required,
					autocapitalize: "off",
					autocomplete: "off",
					autocorrect: "off",
					class: [
						"a_form_control a_json__textarea",
						this.inputClass,
						{ a_form_control_invalid: this.isErrors }
					],
					disabled: this.disabledAttribut,
					spellcheck: "false",
					...this.inputAttributes,
					onInput: this.onInput,
					onFocus: this.onFocus,
					onBlur: this.onBlur
				})]),
				this.parseError ? h(t, {
					alwaysTranslate: this.alwaysTranslate,
					class: "a_form_element__invalid_text",
					html: "_A_JSON_ERROR_HTML_{{error}}_",
					extra: { error: this.parseError }
				}) : ""
			]), h("div", { class: "a_column a_column_6 a_column_12_touch" }, [h(t, {
				tag: "div",
				text: "_A_JSON_CURRENT_VALUE_"
			}), g(h("div", {
				class: "a_json__code",
				style: this.styleMaxHeight
			}), [[e, this.jsonString]])])]),
			h(a, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && h(i, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
//#endregion
export { x as default };
