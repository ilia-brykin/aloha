import e from "../../ATranslation/ATranslation.js";
import { getPropDefault as t } from "../../plugins/AComponentsPlugin.js";
import n from "../../const/placements.js";
import r from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import i from "../../AElement/AElement.js";
import a from "../AErrorsText/AErrorsText.js";
import o from "../AFormHelpText/AFormHelpText.js";
import s from "../AFormLabelDescription/AFormLabelDescription.js";
import c from "../AFormReadonly/AFormReadonly.js";
import l from "../compositionApi/UiAPI.js";
import { AIsDataPreparedInjection as u } from "../const/UiInjectionKeys.js";
import d from "../compositionApi/UiStyleHideAPI.js";
import f from "../compositionApi/UiDataFromServerAPI.js";
import p from "../compositionApi/UiDataSortAPI.js";
import m from "../compositionApi/UiDataWatchEmitAPI.js";
import h from "../compositionApi/UiDataWithKeyIdAndLabelAPI.js";
import ee from "../compositionApi/UiLoadingAPI.js";
import g from "../compositionApi/UiTextAfterLabelAPI.js";
import _ from "../../AIcon/Icons/ChevronDown.js";
import { getVirtualProps as v } from "../../compositionAPI/VirtualListAPI.js";
import y from "../ASelect/ASelectLabelElement/ASelectLabelElement.js";
import b from "./AMultiselectOrderedItem/AMultiselectOrderedItem.js";
import x from "../ASelect/ASelect.js";
import S from "./compositionAPI/AllAPI.js";
import C from "./compositionAPI/AttributesAPI.js";
import te from "./compositionAPI/DataAPI.js";
import ne from "./compositionAPI/ModelAPI.js";
import { AMultiselectOrderedTexts as w } from "./utils/texts.js";
import re from "./compositionAPI/TextsAPI.js";
import T from "../../AIcon/Icons/ChevronUp.js";
import E from "../../AIcon/Icons/Trash.js";
import { computed as D, h as O, provide as k, watch as A } from "vue";
import { uniqueId as j } from "lodash-es";
//#region src/ui/AMultiselectOrdered/AMultiselectOrdered.js
var M = {
	name: "AMultiselectOrdered",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		apiSaveId: {
			type: String,
			required: !1,
			default: void 0
		},
		attributesBtnDeselectAll: {
			type: Object,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "attributesBtnDeselectAll",
				defaultValue: {}
			})
		},
		attributesBtnSelectAll: {
			type: Object,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "attributesBtnSelectAll",
				defaultValue: {}
			})
		},
		attributesFieldset: {
			type: Object,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "attributesFieldset",
				defaultValue: {}
			})
		},
		btnDeleteClass: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "btnDeleteClass",
				defaultValue: "a_btn a_btn_primary"
			})
		},
		btnDeleteIcon: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "btnDeleteIcon",
				defaultValue: E
			})
		},
		btnDownClass: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "btnDownClass",
				defaultValue: "a_btn a_btn_outline_secondary"
			})
		},
		btnDownIcon: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "btnDownIcon",
				defaultValue: _
			})
		},
		btnGroupClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "btnGroupClass",
				defaultValue: "a_btn_group"
			})
		},
		btnUpClass: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "btnUpClass",
				defaultValue: "a_btn a_btn_outline_secondary"
			})
		},
		btnUpIcon: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "btnUpIcon",
				defaultValue: T
			})
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		classFieldset: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "classFieldset"
			})
		},
		data: {
			type: Array,
			required: !1,
			default: void 0
		},
		dataExtra: {
			type: Array,
			required: !1,
			default: () => []
		},
		mergeData: {
			type: Boolean,
			required: !1,
			default: !1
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
		hasBorder: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "hasBorder",
				defaultValue: !0
			})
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
			default: () => j("a_m_select_ordered_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		isDataSimpleArray: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isDeselectAll: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "isDeselectAll",
				defaultValue: !1
			})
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
		isSelectAll: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "isSelectAll",
				defaultValue: !1
			})
		},
		keyDisabled: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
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
			default: () => t({
				componentName: "AMultiselectOrdered",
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
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "keyId",
				defaultValue: "value"
			})
		},
		keyLabel: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "keyLabel",
				defaultValue: "label"
			})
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
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "labelClass"
			})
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
		labelTitle: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		listItemClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "listItemClass",
				defaultValue: "a_list_group__item"
			})
		},
		loading: {
			type: Boolean,
			required: !1,
			default: !1
		},
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelValue: {
			type: Array,
			required: !1,
			default: () => []
		},
		options: {
			type: Object,
			required: !1,
			default: () => ({})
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
				componentName: "AMultiselectOrdered",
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
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "search",
				defaultValue: !1
			})
		},
		searchApi: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "searchApi",
				defaultValue: !1
			})
		},
		searchApiKey: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "searchApiKey"
			})
		},
		searchInGroup: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "searchInGroup",
				defaultValue: !1
			})
		},
		searchOutside: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "searchOutside",
				defaultValue: !1
			})
		},
		searchTextInHtml: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "searchTextInHtml",
				defaultValue: !1
			})
		},
		searchTimeout: {
			type: Number,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "searchTimeout",
				defaultValue: 0
			})
		},
		selectButtonClass: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectButtonClass"
			})
		},
		selectButtonClassDefault: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectButtonClassDefault",
				defaultValue: "a_form_control a_select_toggle"
			})
		},
		selectCaretIcon: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectCaretIcon",
				defaultValue: _
			})
		},
		selectHasCaret: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectHasCaret",
				defaultValue: !0
			})
		},
		selectInBody: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectInBody",
				defaultValue: !0
			})
		},
		selectIsCloseByClick: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectIsCloseByClick",
				defaultValue: !1
			})
		},
		selectIsLabelFloat: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectIsLabelFloat",
				defaultValue: !0
			})
		},
		selectLabelPosition: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectLabelPosition"
			}),
			validator: (e) => [
				"float",
				"inset",
				"top"
			].indexOf(e) !== -1
		},
		selectIsSelectionCloseable: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectIsSelectionCloseable",
				defaultValue: !0
			})
		},
		selectLabel: {
			type: [String, Number],
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectLabel",
				defaultValue: "_A_MULTISELECT_ORDERED_LABEL_SELECT_"
			})
		},
		selectLabelClass: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectLabelClass"
			})
		},
		selectLabelScreenReader: {
			type: String,
			required: !1,
			default: void 0
		},
		selectMenuClass: {
			type: [String, Object],
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectMenuClass"
			})
		},
		selectMenuWidthType: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectMenuWidthType",
				defaultValue: "as_button"
			}),
			validator: (e) => ["as_button", "by_content"].indexOf(e) !== -1
		},
		selectPlaceholder: {
			type: String,
			required: !1,
			default: void 0
		},
		selectPlacement: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectPlacement",
				defaultValue: "bottom-end"
			}),
			validator: (e) => n.indexOf(e) !== -1
		},
		selectPopperContainerId: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "selectPopperContainerId",
				defaultValue: "a_select_container"
			})
		},
		slotName: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "slotName"
			})
		},
		sortOrder: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "sortOrder",
				defaultValue: "asc"
			}),
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		sortOrderGroup: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "sortOrderGroup",
				defaultValue: "asc"
			}),
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		texts: {
			type: Object,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "texts",
				defaultValue: { ...w }
			})
		},
		translateData: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "translateData",
				defaultValue: !1
			})
		},
		translateGroup: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "AMultiselectOrdered",
				propName: "translateGroup",
				defaultValue: !1
			})
		},
		url: {
			type: String,
			required: !1,
			default: void 0
		},
		urlRetrieve: {
			type: String,
			required: !1,
			default: void 0
		},
		urlParams: {
			type: Object,
			required: !1,
			default: void 0
		},
		urlRetrieveParams: {
			type: Object,
			required: !1,
			default: void 0
		},
		urlTemplateData: {
			type: Object,
			required: !1,
			default: void 0
		},
		...v({ componentName: "AMultiselectOrdered" })
	},
	emits: [
		"blur",
		"focus",
		"onSearchOutside",
		"open",
		"update:modelValue",
		"updateData"
	],
	setup(e, t) {
		let { attributesToExcludeFromRender: n } = r(e), { componentStyleHide: i } = d(e), { textAfterLabel: a } = g(e), { textBtnDeleteTitle: o, textBtnDownTitle: s, textBtnGroupAriaLabel: c, textBtnUpTitle: _, textDeselectAll: v, textGroupAllAriaLabel: y, textModelEmpty: b, textSelectAll: x } = re(e), { ariaDescribedbyLocal: w, changeModel: T, clearModel: E, errorsId: O, helpTextId: j, htmlIdLocal: M, isErrors: N, labelDescriptionId: P, onBlur: F, onFocus: I } = l(e, t), { idForSelect: L } = C(e, { htmlIdLocal: M }), { dataFromRetrieve: R, dataFromServer: z, dataExtraLocal: B, dataKeyByKeyIdLocal: V, dataLocal: H, hasDataExtra: U } = h(e), { loadDataFromServer: ie, loadDataFromServerForRetrieve: W, loadDataFromServerForSearchAPI: G, loadingDataFromServer: K, loadingSearchApi: q, updateUrlPropsComputed: J, urlPropsComputed: Y } = f(e, {
			changeModel: T,
			dataExtraLocal: B,
			dataFromRetrieve: R,
			dataFromServer: z
		}), { loadingLocal: ae } = ee(e, { loadingDataFromServer: K });
		m(t, {
			dataKeyByKeyIdLocal: V,
			dataLocal: H
		});
		let { changeModelFromSelect: oe, deleteItem: se, modelValueFiltered: X, onDownItem: ce, onUpItem: le } = ne(e, {
			changeModel: T,
			dataKeyByKeyIdLocal: V
		}), { dataSort: ue } = p(e, { data: H }), { dataExtraLocalFiltered: Z, dataSortFiltered: Q } = te(e, {
			dataExtraLocal: B,
			dataSort: ue,
			modelValueFiltered: X
		}), $ = D(() => X.value.map((e, t) => {
			let n = V.value[e] || {};
			return {
				data: n,
				index: t,
				isInvalid: !!n.__invalidEntry__,
				modelValue: e
			};
		})), de = D(() => $.value.filter((e) => !e.isInvalid)), fe = D(() => $.value.filter((e) => e.isInvalid)), { deselectAll: pe, disabledDeselectAll: me, disabledSelectAll: he, selectAll: ge } = S(e, {
			changeModel: T,
			dataExtraLocalFiltered: Z,
			dataSortFiltered: Q,
			modelValueFiltered: X
		});
		return A(Y, J), k(u, !0), ie(), G(), (!e.url || e.searchApi) && W(), {
			ariaDescribedbyLocal: w,
			attributesToExcludeFromRender: n,
			changeModelFromSelect: oe,
			clearModel: E,
			componentStyleHide: i,
			dataExtraLocalFiltered: Z,
			dataKeyByKeyIdLocal: V,
			dataLocal: H,
			dataSortFiltered: Q,
			deleteItem: se,
			deselectAll: pe,
			disabledDeselectAll: me,
			disabledSelectAll: he,
			errorsId: O,
			hasDataExtra: U,
			helpTextId: j,
			htmlIdLocal: M,
			idForSelect: L,
			invalidOrderedItems: fe,
			isErrors: N,
			labelDescriptionId: P,
			loadingLocal: ae,
			loadingSearchApi: q,
			modelValueFiltered: X,
			onBlur: F,
			onDownItem: ce,
			onFocus: I,
			onUpItem: le,
			selectAll: ge,
			textAfterLabel: a,
			textBtnDeleteTitle: o,
			textBtnDownTitle: s,
			textBtnGroupAriaLabel: c,
			textBtnUpTitle: _,
			textDeselectAll: v,
			textGroupAllAriaLabel: y,
			textModelEmpty: b,
			textSelectAll: x,
			validOrderedItems: de
		};
	},
	render() {
		return this.isRender ? this.readonly ? O(c, {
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
			modelValue: void 0,
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide,
			type: "multiselectOrdered"
		}, this.modelValueFiltered.length ? () => [O("ul", {}, [this.modelValueFiltered.map((e) => O(y, {
			key: e,
			alwaysTranslate: this.alwaysTranslate,
			data: this.dataKeyByKeyIdLocal[e] || {},
			slotName: this.slotName,
			tag: "li"
		}, this.$slots))])] : "") : O("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			type: void 0,
			...this.attributesToExcludeFromRender
		}, [O("div", { class: "a_form_element__parent" }, [
			O("fieldset", {
				id: this.htmlIdLocal,
				tabindex: -1,
				class: [
					"a_fieldset",
					this.classFieldset,
					{
						a_fieldset_invalid: this.isErrors,
						a_fieldset_no_border: !this.hasBorder,
						a_fieldset_with_legend: this.label
					}
				],
				"aria-describedby": this.ariaDescribedbyLocal,
				...this.attributesFieldset
			}, [
				this.label || this.labelScreenReader ? O(i, {
					type: "text",
					alwaysTranslate: this.alwaysTranslate,
					tag: "legend",
					class: [
						"a_legend",
						{ a_legend_invalid: this.isErrors },
						this.labelClass
					],
					extra: this.extra,
					html: this.label,
					title: this.labelTitle || this.label,
					textScreenReader: this.labelScreenReader,
					textAfter: this.textAfterLabel
				}) : "",
				O(s, {
					hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
					id: this.labelDescriptionId,
					alwaysTranslate: this.alwaysTranslate,
					html: this.labelDescription,
					extra: this.extra,
					isLabelFloat: !1
				}),
				O("div", { class: ["a_fieldset__content"] }, [
					this.validOrderedItems.length ? O("ul", { class: "a_list_group a_m_select_ordered__ul" }, this.validOrderedItems.map((e) => O(b, {
						id: this.htmlIdLocal,
						key: `${e.modelValue}_${e.index}`,
						alwaysTranslate: this.alwaysTranslate,
						btnDeleteClass: this.btnDeleteClass,
						btnDeleteIcon: this.btnDeleteIcon,
						btnDeleteTitle: this.textBtnDeleteTitle,
						btnDownClass: this.btnDownClass,
						btnDownIcon: this.btnDownIcon,
						btnDownTitle: this.textBtnDownTitle,
						btnGroupAriaLabel: this.textBtnGroupAriaLabel,
						btnGroupClass: this.btnGroupClass,
						btnUpClass: this.btnUpClass,
						btnUpIcon: this.btnUpIcon,
						btnUpTitle: this.textBtnUpTitle,
						listItemClass: this.listItemClass,
						data: e.data,
						disabled: this.disabled,
						index: e.index,
						isLastItem: e.index === this.modelValueFiltered.length - 1,
						modelValue: e.modelValue,
						slotName: this.slotName,
						onDeleteItem: this.deleteItem,
						onUpItem: this.onUpItem,
						onDownItem: this.onDownItem
					}, this.$slots))) : "",
					this.invalidOrderedItems.length ? O("div", { class: "a_m_select_ordered__invalid_entries" }, [
						this.validOrderedItems.length ? O("div", {
							class: "a_divider",
							"aria-hidden": !0
						}) : "",
						O(e, {
							alwaysTranslate: this.alwaysTranslate,
							class: "text-muted",
							tag: "strong",
							text: "_A_MULTISELECT_ORDERED_GROUP_INVALID_ENTRIES_"
						}),
						O("ul", { class: "a_list_group a_m_select_ordered__ul text-muted" }, this.invalidOrderedItems.map((e) => O(b, {
							id: this.htmlIdLocal,
							key: `${e.modelValue}_${e.index}_invalid`,
							alwaysTranslate: this.alwaysTranslate,
							btnDeleteClass: this.btnDeleteClass,
							btnDeleteIcon: this.btnDeleteIcon,
							btnDeleteTitle: this.textBtnDeleteTitle,
							btnDownClass: this.btnDownClass,
							btnDownIcon: this.btnDownIcon,
							btnDownTitle: this.textBtnDownTitle,
							btnGroupAriaLabel: this.textBtnGroupAriaLabel,
							btnGroupClass: this.btnGroupClass,
							btnUpClass: this.btnUpClass,
							btnUpIcon: this.btnUpIcon,
							btnUpTitle: this.textBtnUpTitle,
							listItemClass: this.listItemClass,
							data: e.data,
							disabled: this.disabled,
							index: e.index,
							isLastItem: e.index === this.modelValueFiltered.length - 1,
							modelValue: e.modelValue,
							slotName: this.slotName,
							onDeleteItem: this.deleteItem,
							onUpItem: this.onUpItem,
							onDownItem: this.onDownItem
						}, this.$slots)))
					]) : "",
					this.isDeselectAll || this.isSelectAll || !this.modelValueFiltered.length ? O("div", { class: "a_m_select_ordered__panel" }, [this.modelValueFiltered.length ? "" : O(e, {
						class: "a_m_select_ordered__empty",
						tag: "div",
						html: this.textModelEmpty
					}), O(e, {
						"aria-label": this.textGroupAllAriaLabel,
						role: "group",
						class: "a_btn_group",
						tag: "div"
					}, () => [this.isSelectAll ? O(i, {
						"aria-disabled": this.disabledSelectAll,
						type: "button",
						text: this.textSelectAll,
						onClick: this.selectAll,
						...this.attributesBtnSelectAll,
						class: [this.attributesBtnDeselectAll.class || "a_btn a_btn_outline_secondary", { disabled: this.disabledSelectAll }]
					}) : "", this.isDeselectAll ? O(i, {
						"aria-disabled": this.disabledDeselectAll,
						type: "button",
						text: this.textDeselectAll,
						onClick: this.deselectAll,
						...this.attributesBtnDeselectAll,
						class: [this.attributesBtnDeselectAll.class || "a_btn a_btn_outline_secondary", { disabled: this.disabledDeselectAll }]
					}) : ""])]) : "",
					O(x, {
						alwaysTranslate: this.alwaysTranslate,
						buttonClass: this.selectButtonClass,
						buttonClassDefault: this.selectButtonClassDefault,
						caretIcon: this.selectCaretIcon,
						change: this.changeModelFromSelect,
						data: this.dataSortFiltered,
						dataExtra: this.dataExtraLocalFiltered,
						disabled: this.disabled,
						extra: this.extra,
						hasCaret: this.selectHasCaret,
						id: this.idForSelect,
						inBody: this.selectInBody,
						isCloseByClick: this.selectIsCloseByClick,
						isLabelFloat: this.selectIsLabelFloat,
						labelPosition: this.selectLabelPosition,
						isSelectionCloseable: this.selectIsSelectionCloseable,
						keyDisabled: this.keyDisabled,
						keyDisabledCallback: this.keyDisabledCallback,
						keyGroup: this.keyGroup,
						keyGroupLabelCallback: this.keyGroupLabelCallback,
						keyId: this.keyId,
						keyLabel: this.keyLabel,
						keyLabelCallback: this.keyLabelCallback,
						label: this.selectLabel,
						labelClass: this.selectLabelClass,
						labelScreenReader: this.selectLabelScreenReader,
						loading: this.loading,
						menuWidthType: this.selectMenuWidthType,
						options: this.options,
						placeholder: this.selectPlaceholder,
						placement: this.selectPlacement,
						popperContainerId: this.selectPopperContainerId,
						search: this.search,
						searchInGroup: this.searchInGroup,
						searchTimeout: this.searchTimeout,
						searchTextInHtml: this.searchTextInHtml,
						selectMenuClass: this.selectMenuClass,
						slotName: this.slotName,
						translateGroup: this.translateGroup,
						type: "multiselect",
						isVirtual: this.isVirtual,
						virtualItemSize: this.virtualItemSize,
						virtualMinItems: this.virtualMinItems,
						virtualOverscan: this.virtualOverscan
					}, this.$slots)
				])
			]),
			O(o, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && O(a, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
//#endregion
export { M as default };
