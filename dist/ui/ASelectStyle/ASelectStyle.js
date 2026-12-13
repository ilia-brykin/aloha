import { getTranslatedText as e } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import { getPropDefault as t } from "../../plugins/AComponentsPlugin.js";
import n from "../../const/placements.js";
import r from "../../AIcon/Icons/ChevronDown.js";
import { getVirtualProps as i } from "../../compositionAPI/VirtualListAPI.js";
import a from "../ASelect/ASelect.js";
import o from "./compositionAPI/DataAPI.js";
import s from "./compositionAPI/EventsAPI.js";
import c from "./compositionAPI/KeyLabelCallbackAPI.js";
import l from "./compositionAPI/TypeAPI.js";
import { h as u } from "vue";
import { uniqueId as d } from "lodash-es";
//#region src/ui/ASelectStyle/ASelectStyle.js
var f = {
	name: "ASelectStyle",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		buttonClass: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "buttonClass"
			})
		},
		buttonClassDefault: {
			type: [String, Object],
			required: !1,
			default: "a_form_control a_select_toggle"
		},
		caretIcon: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "caretIcon",
				defaultValue: r
			})
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		class: {
			type: [String, Object],
			required: !1
		},
		countMultiselect: {
			type: Number,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "countMultiselect",
				defaultValue: 4
			})
		},
		data: {
			type: Array,
			required: !1,
			default: void 0
		},
		dataExtended: {
			type: Array,
			required: !1,
			default: () => []
		},
		dependencies: {
			type: [Array, Object],
			required: !1,
			default: void 0
		},
		deselectable: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "deselectable",
				defaultValue: !0
			})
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
		exceededItemsDeletable: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "exceededItemsDeletable",
				defaultValue: !0
			})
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
		filterGroups: {
			type: [Array, Object],
			required: !1,
			default: void 0
		},
		hasCaret: {
			type: Boolean,
			required: !1,
			default: !0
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
			default: () => d("a_select_styles_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		inBody: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "inBody",
				defaultValue: !0
			})
		},
		isCloseByClick: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "isCloseByClick"
			})
		},
		isDeselectAll: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "isDeselectAll",
				defaultValue: !1
			})
		},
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
		isSelectAll: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "isSelectAll",
				defaultValue: !1
			})
		},
		isSelectionCloseable: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "isSelectionCloseable",
				defaultValue: !0
			})
		},
		keyDisabled: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "keyDisabled"
			})
		},
		keyDisabledCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		keyGroup: {
			type: [
				String,
				Number,
				Array
			],
			required: !1,
			default: () => ["groupName", "subGroupName"]
		},
		keyGroupLabelCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		keyId: {
			type: String,
			required: !1,
			default: "value"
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
		keyTitleCallback: {
			type: Function,
			required: !1,
			default: ({ item: t }) => e({ placeholder: t.label })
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
			type: String,
			required: !1,
			default: void 0
		},
		maxCountMultiselect: {
			type: Number,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "maxCountMultiselect"
			}),
			validator: (e) => e > 0
		},
		menuWidthType: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "menuWidthType",
				defaultValue: "as_button"
			}),
			validator: (e) => ["as_button", "by_content"].indexOf(e) !== -1
		},
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelValue: {
			type: [String, Array],
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "modelValue"
			})
		},
		options: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		placeholder: {
			type: String,
			required: !1,
			default: void 0
		},
		placement: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "placement",
				defaultValue: "bottom-end"
			}),
			validator: (e) => n.indexOf(e) !== -1
		},
		popperContainerId: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "popperContainerId",
				defaultValue: "a_select_container"
			})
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
			default: () => t({
				componentName: "ASelectStyle",
				propName: "readonlyDefault",
				defaultValue: ""
			})
		},
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		search: {
			type: Boolean,
			required: !1,
			default: !0
		},
		searchTimeout: {
			type: Number,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "searchTimeout",
				defaultValue: 0
			})
		},
		selectMenuClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		slotName: {
			type: String,
			required: !1,
			default: void 0
		},
		sortOrder: {
			type: String,
			required: !1,
			default: () => "asc",
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		sortOrderGroup: {
			type: String,
			required: !1,
			default: "asc",
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		textDeselectAll: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "textDeselectAll",
				defaultValue: "_A_SELECT_DESELECT_ALL_"
			})
		},
		textSelectAll: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "textSelectAll",
				defaultValue: "_A_SELECT_SELECT_ALL_"
			})
		},
		translateGroup: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "translateGroup",
				defaultValue: !1
			})
		},
		type: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ASelectStyle",
				propName: "type",
				defaultValue: "select"
			}),
			validator: (e) => [
				"select",
				"selectStyle",
				"multiselect",
				"multiselectStyle"
			].indexOf(e) !== -1
		},
		...i({ componentName: "ASelectStyle" })
	},
	emits: [
		"blur",
		"focus",
		"open",
		"update:modelValue"
	],
	setup(e, t) {
		let { blur: n, focus: r, open: i, updateModelValue: a } = s(t), { typeLocal: u } = l(e), { dataLocal: d } = o(e), { keyLabelCallback: f } = c();
		return {
			blur: n,
			dataLocal: d,
			focus: r,
			keyLabelCallback: f,
			open: i,
			typeLocal: u,
			updateModelValue: a
		};
	},
	render() {
		return u(a, {
			...this.$props,
			keyLabelCallback: this.keyLabelCallback,
			translateData: !0,
			type: this.typeLocal,
			data: this.dataLocal,
			searchInGroup: !1,
			searchTextInHtml: !0,
			onBlur: this.blur,
			onFocus: this.focus,
			onOpen: this.open,
			"onUpdate:modelValue": this.updateModelValue,
			filterGroups: void 0,
			dataExtended: void 0
		}, this.$slots);
	}
};
//#endregion
export { f as default };
