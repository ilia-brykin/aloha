import { uniqueId as e } from "lodash-es";
//#region src/ui/mixins/UiMixinProps.js
var t = {
	props: {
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
		errorsAll: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		errorsClass: {
			type: [String, Object],
			required: !1,
			default: void 0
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
			default: () => e("a_ui_")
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
		inputClass: { required: !1 },
		isHide: {
			type: Boolean,
			required: !1
		},
		isLabelFloat: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		labelPosition: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => [
				"float",
				"inset",
				"top"
			].indexOf(e) !== -1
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
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelUndefined: {
			required: !1,
			default: null
		},
		modelValue: {
			type: [String, Number],
			required: !1
		},
		options: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		type: {
			type: String,
			required: !1
		}
	},
	emits: [
		"update:modelValue",
		"focus",
		"blur"
	]
};
//#endregion
export { t as default };
