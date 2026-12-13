import { getPropDefault as e } from "../../plugins/AComponentsPlugin.js";
import t from "../../const/placements.js";
import n from "../../AIcon/Icons/ChevronDown.js";
import { getVirtualProps as r } from "../../compositionAPI/VirtualListAPI.js";
import i from "../ASelect/ASelect.js";
import a from "./ASelectIconSlot/ASelectIconSlot.js";
import o from "./compositionAPI/EventsAPI.js";
import s from "./compositionAPI/IconsAPI.js";
import c from "./compositionAPI/TypeAPI.js";
import { h as l } from "vue";
import { uniqueId as u } from "lodash-es";
//#region src/ui/ASelectIcon/ASelectIcon.js
var d = {
	name: "ASelectIcon",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		buttonClass: {
			type: String,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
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
			default: () => e({
				componentName: "ASelectIcon",
				propName: "caretIcon",
				defaultValue: n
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
			default: () => e({
				componentName: "ASelectIcon",
				propName: "countMultiselect",
				defaultValue: 4
			})
		},
		data: {
			type: Array,
			required: !1,
			default: void 0
		},
		dependencies: {
			type: [Array, Object],
			required: !1,
			default: void 0
		},
		deselectable: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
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
			default: () => e({
				componentName: "ASelectIcon",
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
			default: () => u("a_select_icon_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		inBody: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
				propName: "inBody",
				defaultValue: !0
			})
		},
		isCloseByClick: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
				propName: "isCloseByClick"
			})
		},
		isDeselectAll: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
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
			default: () => e({
				componentName: "ASelectIcon",
				propName: "isSelectAll",
				defaultValue: !1
			})
		},
		isSelectionCloseable: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
				propName: "isSelectionCloseable",
				defaultValue: !0
			})
		},
		keyDisabled: {
			type: String,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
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
			default: () => e({
				componentName: "ASelectIcon",
				propName: "keyGroup"
			})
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
		keyTitle: {
			type: String,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
				propName: "keyTitle"
			})
		},
		keyTitleCallback: {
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
			type: String,
			required: !1,
			default: void 0
		},
		maxCountMultiselect: {
			type: Number,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
				propName: "maxCountMultiselect"
			}),
			validator: (e) => e > 0
		},
		menuWidthType: {
			type: String,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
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
		modelUndefined: {
			required: !1,
			default: null
		},
		modelValue: {
			type: [String, Array],
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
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
			default: () => e({
				componentName: "ASelectIcon",
				propName: "placement",
				defaultValue: "bottom-end"
			}),
			validator: (e) => t.indexOf(e) !== -1
		},
		popperContainerId: {
			type: String,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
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
			default: () => e({
				componentName: "ASelectIcon",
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
		searchTextInHtml: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
				propName: "searchTextInHtml",
				defaultValue: !1
			})
		},
		searchTimeout: {
			type: Number,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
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
			default: "icon"
		},
		sortOrder: {
			type: String,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
				propName: "sortOrder"
			}),
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		textDeselectAll: {
			type: String,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
				propName: "textDeselectAll",
				defaultValue: "_A_SELECT_DESELECT_ALL_"
			})
		},
		textSelectAll: {
			type: String,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
				propName: "textSelectAll",
				defaultValue: "_A_SELECT_SELECT_ALL_"
			})
		},
		translateGroup: {
			type: Boolean,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
				propName: "translateGroup",
				defaultValue: !1
			})
		},
		type: {
			type: String,
			required: !1,
			default: () => e({
				componentName: "ASelectIcon",
				propName: "type",
				defaultValue: "select"
			}),
			validator: (e) => [
				"select",
				"selectIcon",
				"multiselect",
				"multiselectIcon"
			].indexOf(e) !== -1
		},
		...r({ componentName: "ASelectIcon" })
	},
	emits: [
		"blur",
		"focus",
		"open",
		"update:modelValue"
	],
	setup(e, t) {
		let { iconsLocal: n } = s(e), { blur: r, focus: i, open: a, updateModelValue: l } = o(t), { typeLocal: u } = c(e);
		return {
			blur: r,
			focus: i,
			iconsLocal: n,
			open: a,
			typeLocal: u,
			updateModelValue: l
		};
	},
	render() {
		return l(i, {
			...this.$props,
			type: this.typeLocal,
			data: this.iconsLocal,
			onBlur: this.blur,
			onFocus: this.focus,
			onOpen: this.open,
			"onUpdate:modelValue": this.updateModelValue
		}, {
			icon: ({ item: e, label: t, labelFiltered: n, inDropdown: r }) => l(a, {
				icon: e.value,
				label: t,
				labelFiltered: n,
				inDropdown: r
			}),
			...this.$slots
		});
	}
};
//#endregion
export { d as default };
