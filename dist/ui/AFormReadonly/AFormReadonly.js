import e from "../../ATranslation/ATranslation.js";
import t from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import n from "../AFormHelpText/AFormHelpText.js";
import r from "../ALabel/ALabel.js";
import i from "./compositionAPI/AttributesAPI.js";
import a from "./compositionAPI/ModelAPI.js";
import { h as o, provide as s, toRef as c } from "vue";
//#region src/ui/AFormReadonly/AFormReadonly.js
var l = {
	name: "AFormReadonly",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		collapsible: {
			type: Boolean,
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
		id: {
			type: String,
			required: !0
		},
		isCollapsed: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isRange: {
			type: Boolean,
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
		type: {
			type: String,
			required: !1,
			default: void 0
		},
		valueClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		valueParentClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		valueTag: {
			type: String,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let n = c(e, "isRange"), { attributesToExcludeFromRender: r } = t(e), { ariaDescribedby: o, ariaLabelledby: l, helpTextId: u, labelId: d, role: f, valueId: p } = i(e), { modelValueReadonly: m } = a(e);
		return s("isRangeProvide", n), {
			ariaDescribedby: o,
			ariaLabelledby: l,
			attributesToExcludeFromRender: r,
			helpTextId: u,
			labelId: d,
			modelValueReadonly: m,
			role: f,
			valueId: p
		};
	},
	render() {
		return o("div", {
			"aria-labelledby": this.ariaLabelledby,
			"aria-describedby": this.ariaDescribedby,
			class: "a_form_element_readonly",
			role: this.role,
			...this.attributesToExcludeFromRender
		}, [
			this.label || this.labelScreenReader ? o(r, {
				id: this.id,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				isLabelFloat: !1,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				readonly: !0,
				required: !1,
				tag: "div",
				type: this.type
			}) : "",
			o("div", {
				id: this.valueId,
				class: ["a_form_element_readonly_value", this.valueParentClass]
			}, [this.$slots.default ? this.$slots.default() : o(e, {
				class: this.valueClass,
				extra: this.extra,
				html: this.modelValueReadonly,
				tag: this.valueTag
			})]),
			o(n, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			})
		]);
	}
};
//#endregion
export { l as default };
