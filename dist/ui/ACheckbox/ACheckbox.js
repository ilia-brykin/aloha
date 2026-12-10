import e from "./ACheckboxItem/ACheckboxItem.js";
import t from "./ACheckboxLegend/ACheckboxLegend.js";
import n from "../ACheckboxRadioGroups/ACheckboxRadioGroups.js";
import r from "../../ACloak/ACloak.js";
import i from "../../AElement/AElement.js";
import a from "../AErrorsText/AErrorsText.js";
import o from "../AFormHelpText/AFormHelpText.js";
import s from "../AFormLabelDescription/AFormLabelDescription.js";
import c from "../AFormReadonly/AFormReadonly.js";
import l from "../AInput/AInput.js";
import u from "../../ATranslation/ATranslation.js";
import d from "./compositionAPI/AttributesAPI.js";
import f from "./compositionAPI/ChangeAPI.js";
import p from "./compositionAPI/ModelAPI.js";
import m from "./compositionAPI/SelectAllAPI.js";
import h from "../compositionApi/UIDataGroupAPI.js";
import ee from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import te from "../compositionApi/UiAPI.js";
import ne from "../compositionApi/UiCollapseAPI.js";
import re from "../compositionApi/UiDataFromServerAPI.js";
import ie from "../compositionApi/UiDataSortAPI.js";
import ae from "../compositionApi/UiDataWatchEmitAPI.js";
import oe from "../compositionApi/UiDataWithKeyIdAndLabelAPI.js";
import g from "../compositionApi/UiLoadingAPI.js";
import _ from "../compositionApi/UiSearchAPI.js";
import v from "../compositionApi/UiStyleHideAPI.js";
import y from "../compositionApi/UiTextAfterLabelAPI.js";
import { getPropDefault as b } from "../../plugins/AComponentsPlugin.js";
import { mergeSkeleton as x } from "../../ASkeleton/utils/renderSkeleton.js";
import { computed as S, h as C, watch as se } from "vue";
import { uniqueId as w } from "lodash-es";
// src/ui/ACheckbox/ACheckbox.js
var T = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-search\" viewBox=\"0 0 16 16\">\n  <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\"/>\n</svg>", E = {
	name: "ACheckbox",
	inheritAttrs: !1,
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		apiSaveId: {
			type: String,
			required: !1,
			default: void 0
		},
		attributesFieldset: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		classButtonGroupDefault: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: "a_btn a_btn_outline_primary"
		},
		classDataParent: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		classFieldset: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		collapsible: {
			type: Boolean,
			required: !1,
			default: void 0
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
			required: !1,
			default: void 0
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
			default: !0
		},
		hasControlCheckbox: {
			type: Boolean,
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
			default: () => w("a_checkbox_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		inline: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isButtonGroup: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isCollapsed: {
			type: Boolean,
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
			default: !1
		},
		isHide: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isSelectAll: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isWidthAuto: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		keyDisabled: {
			type: String,
			required: !1,
			default: void 0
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
			default: void 0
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
			default: void 0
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
			type: [String, Number],
			required: !1,
			default: void 0
		},
		loading: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelValue: {
			type: Array,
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
		},
		search: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		searchApi: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		searchApiKey: {
			type: String,
			required: !1,
			default: void 0
		},
		searchInGroup: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		searchOutside: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		searchTextInHtml: {
			type: Boolean,
			required: !1
		},
		searchTimeout: {
			type: Number,
			required: !1,
			default: 0,
			validator: (e) => e >= 0
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => b({
				componentName: "ACheckbox",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		slotAppendName: {
			type: String,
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
			default: void 0,
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		sortOrderGroup: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		textDeselectAll: {
			type: String,
			required: !1,
			default: "_A_CHECKBOX_DESELECT_ALL_"
		},
		textSelectAll: {
			type: String,
			required: !1,
			default: "_A_CHECKBOX_SELECT_ALL_"
		},
		texts: {
			type: Object,
			required: !1,
			default: () => ({
				collapseClose: "_A_FIELDSET_COLLAPSE_CLOSE_",
				collapseOpen: "_A_FIELDSET_COLLAPSE_OPEN_",
				notElementsWithSearch: "_A_CHECKBOX_HAS_NOT_ELEMENTS_WITH_SEARCH_",
				search: "_A_CHECKBOX_SEARCH_"
			})
		},
		translateData: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		translateGroup: {
			type: Boolean,
			required: !1,
			default: !1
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
		}
	},
	emits: [
		"focusin",
		"focusout",
		"onSearchOutside",
		"toggleCollapse",
		"updateData",
		"update:modelValue"
	],
	setup(e, t) {
		let { attributesToExcludeFromRender: n } = ee(e), { componentStyleHide: r } = v(e), { ariaDescribedbyLocal: i, changeModel: a, errorsId: o, helpTextId: s, htmlIdLocal: c, isErrors: l, labelDescriptionId: u, onFocusin: b, onFocusout: x, rootRef: C } = te(e, t), { textAfterLabel: w } = y(e), { dataAll: T, dataFromRetrieve: E, dataFromServer: ce, dataExtraLocal: D, dataKeyByKeyIdLocal: O, dataLocal: k, hasDataExtra: A } = oe(e), { loadDataFromServer: j, loadDataFromServerForRetrieve: M, loadDataFromServerForSearchAPI: N, loadingDataFromServer: P, loadingSearchApi: F, onSearchInApi: I, searchApiLocal: L, updateUrlPropsComputed: R, urlPropsComputed: z } = re(e, {
			changeModel: a,
			dataExtraLocal: D,
			dataFromRetrieve: E,
			dataFromServer: ce
		}), { loadingLocal: B } = g(e, { loadingDataFromServer: P });
		ae(t, {
			dataKeyByKeyIdLocal: O,
			dataLocal: k
		});
		let { dataSort: V } = ie(e, { data: k }), { dataGrouped: H, groupsForLever: U, hasKeyGroup: W, keyGroupArray: G } = h(e, { data: V }), { dataGrouped: le, groupsForLever: K } = h(e, { data: D }), q = S(() => V.value.filter((e) => !e.__invalidEntry__)), ue = S(() => V.value.filter((e) => e.__invalidEntry__)), { dataGrouped: de, groupsForLever: fe } = h(e, { data: q }), { hasNotElementsExtraWithSearch: pe, hasNotElementsWithSearch: me, idForButtonSearchOutside: he, modelSearch: ge, modelSearchLowerCase: _e, modelSearchOutside: ve, onSearchOutside: ye, searching: J, searchingElements: Y, searchingElementsExtra: X, searchingGroups: be, searchingGroupsWithSearchInGroup: xe, searchOutsideOrApi: Se, searchOutsideRef: Ce, updateModelSearch: we, updateModelSearchOutside: Te } = _(e, t, {
			data: V,
			dataExtra: D,
			groupsForLever: U,
			groupsForLeverExtra: K,
			htmlIdLocal: c,
			hasKeyGroup: W,
			keyGroupArray: G,
			searchApiLocal: L,
			onSearchInApi: I
		}), { onChangeModelValue: Z } = f(e, { changeModel: a }), { isModelValue: Ee, modelValueFiltered: De, modelValueObj: Q } = p(e, { dataKeyByKeyIdLocal: O }), { hasSelectAllButtons: Oe, isDeselectAllDisabled: ke, isDeselectAllVisible: Ae, isSelectAllDisabled: $, isSelectAllVisible: je, onDeselectAll: Me, onSelectAll: Ne } = m(e, {
			dataExtra: D,
			dataValid: q,
			modelValueObj: Q,
			onChangeModelValue: Z,
			searching: J,
			searchingElements: Y,
			searchingElementsExtra: X
		}), { iconCollapse: Pe, initIsCollapsedLocal: Fe, isCollapsedLocal: Ie, titleCollapse: Le, toggleCollapse: Re } = ne(e, t), { groupId: ze } = d(e, { htmlIdLocal: c });
		return se(z, R, { deep: !0 }), Fe(), j(), N(), (!e.url || e.searchApi) && M(), {
			ariaDescribedbyLocal: i,
			attributesToExcludeFromRender: n,
			componentStyleHide: r,
			dataAll: T,
			dataExtraLocal: D,
			dataExtraGrouped: le,
			dataGrouped: H,
			dataGroupedValid: de,
			dataKeyByKeyIdLocal: O,
			dataSort: V,
			errorsId: o,
			groupId: ze,
			groupsForLever: U,
			groupsForLeverExtra: K,
			groupsForLeverValid: fe,
			hasDataExtra: A,
			hasKeyGroup: W,
			hasNotElementsExtraWithSearch: pe,
			hasNotElementsWithSearch: me,
			hasSelectAllButtons: Oe,
			helpTextId: s,
			htmlIdLocal: c,
			iconCollapse: Pe,
			idForButtonSearchOutside: he,
			invalidDataSort: ue,
			isCollapsedLocal: Ie,
			isDeselectAllDisabled: ke,
			isDeselectAllVisible: Ae,
			isErrors: l,
			isModelValue: Ee,
			isSelectAllDisabled: $,
			isSelectAllVisible: je,
			labelDescriptionId: u,
			loadingLocal: B,
			loadingSearchApi: F,
			modelSearch: ge,
			modelSearchLowerCase: _e,
			modelSearchOutside: ve,
			modelValueFiltered: De,
			modelValueObj: Q,
			onChangeModelValue: Z,
			onDeselectAll: Me,
			onFocusin: b,
			onFocusout: x,
			onSearchOutside: ye,
			onSelectAll: Ne,
			rootRef: C,
			searching: J,
			searchingElements: Y,
			searchingElementsExtra: X,
			searchingGroups: be,
			searchingGroupsWithSearchInGroup: xe,
			searchOutsideOrApi: Se,
			searchOutsideRef: Ce,
			textAfterLabel: w,
			titleCollapse: Le,
			toggleCollapse: Re,
			updateModelSearch: we,
			updateModelSearchOutside: Te,
			validDataSort: q
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return C(c, {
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
			type: "checkbox"
		}, this.isModelValue ? () => [C("ul", {}, [this.modelValueFiltered.map((t, n) => C(e, {
			key: n,
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			dataItem: this.dataKeyByKeyIdLocal[t] || {},
			isButtonGroup: this.isButtonGroup,
			itemIndex: n,
			readonly: !0,
			slotName: this.slotName
		}, this.$slots))])] : "");
		let d = this.invalidDataSort.length > 0, f = !!(this.validDataSort.length || this.hasDataExtra), p = () => d ? C("div", { class: "a_checkbox__invalid_entries" }, [
			f ? C("div", {
				class: "a_divider",
				"aria-hidden": !0
			}) : "",
			C(u, {
				alwaysTranslate: this.alwaysTranslate,
				class: "text-muted",
				tag: "strong",
				text: "_A_CHECKBOX_GROUP_INVALID_ENTRIES_"
			}),
			C("div", { class: [
				"a_checkbox_data",
				{ a_btn_group: this.isButtonGroup },
				this.classDataParent,
				"text-muted"
			] }, [...this.invalidDataSort.map((t, n) => C(e, {
				key: `${n}_invalid`,
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				classButtonGroupDefault: this.classButtonGroupDefault,
				dataItem: t,
				disabled: this.disabled,
				isButtonGroup: this.isButtonGroup,
				isErrors: this.isErrors,
				isWidthAuto: this.isWidthAuto,
				itemIndex: this.validDataSort.length + n,
				keyDisabled: this.keyDisabled,
				keyTitle: this.keyTitle,
				keyTitleCallback: this.keyTitleCallback,
				modelSearch: this.modelSearchLowerCase,
				modelValue: this.modelValue,
				searching: this.searching,
				searchingElements: this.searchingElements,
				searchTextInHtml: this.searchTextInHtml,
				slotAppendName: this.slotAppendName,
				slotName: this.slotName,
				onChangeModelValue: this.onChangeModelValue
			}, this.$slots))])
		]) : null;
		return C("div", {
			ref: "rootRef",
			...this.$attrs,
			style: this.componentStyleHide,
			type: void 0,
			onFocusin: this.onFocusin,
			onFocusout: this.onFocusout,
			...this.attributesToExcludeFromRender
		}, [C("div", { class: ["a_form_element__parent", {
			a_checkbox_inline: this.inline,
			a_checkbox_control: this.hasControlCheckbox
		}] }, [
			C("div", { class: "a_form_element" }, [C("fieldset", {
				id: this.htmlIdLocal,
				tabindex: -1,
				class: [
					"a_fieldset",
					this.classFieldset,
					{
						a_fieldset_no_border: !this.hasBorder,
						a_fieldset_invalid: this.isErrors,
						a_fieldset_collapsed: this.isCollapsedLocal,
						a_fieldset_collapsible: this.collapsible,
						a_fieldset_with_legend: this.label
					}
				],
				"aria-describedby": this.ariaDescribedbyLocal,
				...this.attributesFieldset
			}, [
				this.label || this.labelScreenReader ? C(t, {
					id: this.htmlIdLocal,
					alwaysTranslate: this.alwaysTranslate,
					data: this.dataAll,
					dataKeyByKeyId: this.dataKeyByKeyIdLocal,
					disabled: this.disabled,
					hasControlCheckbox: this.hasControlCheckbox,
					isErrors: this.isErrors,
					label: this.label,
					legendClass: this.labelClass,
					labelScreenReader: this.labelScreenReader,
					main: !0,
					modelValue: this.modelValue,
					modelValueObj: this.modelValueObj,
					textAfter: this.textAfterLabel,
					onChangeModelValue: this.onChangeModelValue
				}) : "",
				this.collapsible ? C(i, {
					"aria-controls": this.groupId,
					"aria-expanded": !this.isCollapsedLocal,
					alwaysTranslate: this.alwaysTranslate,
					class: "a_fieldset__btn_collapse a_btn a_btn_transparent_secondary",
					iconLeft: this.iconCollapse,
					title: this.titleCollapse,
					textScreenReader: this.titleCollapse,
					type: "button",
					onClick: this.toggleCollapse
				}) : "",
				C("div", {
					id: this.groupId,
					class: "a_fieldset__content"
				}, [
					C(s, {
						hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
						id: this.labelDescriptionId,
						alwaysTranslate: this.alwaysTranslate,
						html: this.labelDescription,
						extra: this.extra
					}),
					this.searchOutsideOrApi ? C("div", { class: "a_fieldset__search" }, [C("form", { onSubmit: this.onSearchOutside }, [C("div", { class: "input-group" }, [C(l, {
						alwaysTranslate: this.alwaysTranslate,
						label: this.texts?.search || "_A_CHECKBOX_SEARCH_",
						inputClass: "a_select__element_clickable",
						modelValue: this.modelSearchOutside,
						modelUndefined: "",
						"onUpdate:modelValue": this.updateModelSearchOutside
					}), C(i, {
						alwaysTranslate: this.alwaysTranslate,
						"aria-disabled": this.loadingSearchApi,
						disabled: this.disabled,
						class: "a_btn a_btn_primary",
						type: "submit",
						iconLeft: T
					})])])]) : "",
					this.search ? C(l, {
						alwaysTranslate: this.alwaysTranslate,
						label: this.texts?.search || "_A_CHECKBOX_SEARCH_",
						class: "a_fieldset__search",
						modelValue: this.modelSearch,
						modelUndefined: "",
						"onUpdate:modelValue": this.updateModelSearch
					}) : "",
					this.hasSelectAllButtons ? C("div", { class: "a_checkbox__select_all" }, [this.isSelectAllVisible ? C(i, {
						alwaysTranslate: this.alwaysTranslate,
						class: "a_btn a_btn_outline_primary a_btn_small",
						"aria-disabled": this.isSelectAllDisabled,
						extra: this.extra,
						text: this.textSelectAll,
						type: "button",
						onClick: this.onSelectAll
					}) : "", this.isDeselectAllVisible ? C(i, {
						alwaysTranslate: this.alwaysTranslate,
						class: "a_btn a_btn_outline_primary a_btn_small",
						"aria-disabled": this.isDeselectAllDisabled,
						extra: this.extra,
						text: this.textDeselectAll,
						type: "button",
						onClick: this.onDeselectAll
					}) : ""]) : "",
					this.loadingLocal ? C(r, { skeleton: x(this.skeleton, {
						title: !1,
						rows: 3
					}) }) : "",
					this.hasDataExtra ? C("div", { class: "a_checkbox__data_extra" }, [...this.hasKeyGroup ? [C(n, {
						id: `${this.htmlIdLocal}_extra_lev_0`,
						alwaysTranslate: this.alwaysTranslate,
						classButtonGroupDefault: this.classButtonGroupDefault,
						dataGrouped: this.dataExtraGrouped,
						disabled: this.disabled,
						groupsForLever: this.groupsForLeverExtra,
						hasControlCheckbox: this.hasControlCheckbox,
						isButtonGroup: this.isButtonGroup,
						isErrors: this.isErrors,
						isWidthAuto: this.isWidthAuto,
						keyDisabled: this.keyDisabled,
						keyTitle: this.keyTitle,
						keyTitleCallback: this.keyTitleCallback,
						levelIndex: 0,
						modelSearch: this.modelSearchLowerCase,
						modelValue: this.modelValue,
						modelValueObj: this.modelValueObj,
						searching: this.searching,
						searchingElements: this.searchingElementsExtra,
						searchingGroups: this.searchingGroups,
						searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
						searchTextInHtml: this.searchTextInHtml,
						slotAppendName: this.slotAppendName,
						slotName: this.slotName,
						type: "checkbox",
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)] : this.dataExtraLocal.map((t, n) => C(e, {
						key: n,
						id: this.htmlIdLocal,
						alwaysTranslate: this.alwaysTranslate,
						idSuffix: "extra",
						classButtonGroupDefault: this.classButtonGroupDefault,
						dataItem: t,
						disabled: this.disabled,
						isButtonGroup: this.isButtonGroup,
						isErrors: this.isErrors,
						isWidthAuto: this.isWidthAuto,
						itemIndex: n,
						keyDisabled: this.keyDisabled,
						keyTitle: this.keyTitle,
						keyTitleCallback: this.keyTitleCallback,
						modelSearch: this.modelSearchLowerCase,
						modelValue: this.modelValue,
						searching: this.searching,
						searchingElements: this.searchingElementsExtra,
						searchTextInHtml: this.searchTextInHtml,
						slotAppendName: this.slotAppendName,
						slotName: this.slotName,
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)), this.hasNotElementsExtraWithSearch ? "" : C("div", {
						class: "a_divider",
						"aria-hidden": !0
					})]) : "",
					C("div", {}, this.hasKeyGroup ? [C(n, {
						id: `${this.htmlIdLocal}_lev_0`,
						alwaysTranslate: this.alwaysTranslate,
						classButtonGroupDefault: this.classButtonGroupDefault,
						dataGrouped: this.dataGroupedValid,
						disabled: this.disabled,
						hasControlCheckbox: this.hasControlCheckbox,
						groupsForLever: this.groupsForLeverValid,
						isButtonGroup: this.isButtonGroup,
						isErrors: this.isErrors,
						isWidthAuto: this.isWidthAuto,
						keyDisabled: this.keyDisabled,
						keyTitle: this.keyTitle,
						keyTitleCallback: this.keyTitleCallback,
						levelIndex: 0,
						modelSearch: this.modelSearchLowerCase,
						modelValue: this.modelValue,
						modelValueObj: this.modelValueObj,
						searching: this.searching,
						searchingElements: this.searchingElements,
						searchingGroups: this.searchingGroups,
						searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
						searchTextInHtml: this.searchTextInHtml,
						slotAppendName: this.slotAppendName,
						slotName: this.slotName,
						type: "checkbox",
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)] : [C("div", { class: [
						"a_checkbox_data",
						{ a_btn_group: this.isButtonGroup },
						this.classDataParent
					] }, [...this.validDataSort.map((t, n) => C(e, {
						key: n,
						id: this.htmlIdLocal,
						alwaysTranslate: this.alwaysTranslate,
						classButtonGroupDefault: this.classButtonGroupDefault,
						dataItem: t,
						disabled: this.disabled,
						isButtonGroup: this.isButtonGroup,
						isErrors: this.isErrors,
						isWidthAuto: this.isWidthAuto,
						itemIndex: n,
						keyDisabled: this.keyDisabled,
						keyTitle: this.keyTitle,
						keyTitleCallback: this.keyTitleCallback,
						modelSearch: this.modelSearchLowerCase,
						modelValue: this.modelValue,
						searching: this.searching,
						searchingElements: this.searchingElements,
						searchTextInHtml: this.searchTextInHtml,
						slotAppendName: this.slotAppendName,
						slotName: this.slotName,
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots))])]),
					p(),
					!this.dataSort.length || this.hasNotElementsWithSearch ? C(u, {
						alwaysTranslate: this.alwaysTranslate,
						class: "a_form__not_elements",
						text: this.texts?.notElementsWithSearch || "_A_CHECKBOX_HAS_NOT_ELEMENTS_WITH_SEARCH_"
					}) : ""
				])
			])]),
			C(o, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && C(a, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
export { E as default };
