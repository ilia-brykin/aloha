import e from "../../ATranslation/ATranslation.js";
import { AKeyId as t } from "../../const/AKeys.js";
import { getPropDefault as n } from "../../plugins/AComponentsPlugin.js";
import { mergeSkeleton as r } from "../../ASkeleton/utils/renderSkeleton.js";
import i from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import a from "../../AElement/AElement.js";
import o from "./ARadioItem/ARadioItem.js";
import s from "../ACheckboxRadioGroups/ACheckboxRadioGroups.js";
import c from "../../ACloak/ACloak.js";
import l from "../AErrorsText/AErrorsText.js";
import u from "../AFormHelpText/AFormHelpText.js";
import d from "../AFormLabelDescription/AFormLabelDescription.js";
import f from "../AFormReadonly/AFormReadonly.js";
import p from "../compositionApi/UiAPI.js";
import ee from "../compositionApi/UiStyleHideAPI.js";
import m from "../AInput/AInput.js";
import te from "../ACheckbox/compositionAPI/AttributesAPI.js";
import h from "../compositionApi/UIDataGroupAPI.js";
import g from "../compositionApi/UiCollapseAPI.js";
import _ from "../compositionApi/UiDataFromServerAPI.js";
import v from "../compositionApi/UiDataSortAPI.js";
import y from "../compositionApi/UiDataWatchEmitAPI.js";
import b from "../compositionApi/UiDataWithKeyIdAndLabelAPI.js";
import x from "../compositionApi/UiLoadingAPI.js";
import S from "../compositionApi/UiSearchAPI.js";
import C from "../compositionApi/UiTextAfterLabelAPI.js";
import w from "./compositionAPI/ChangeAPI.js";
import ne from "./compositionAPI/ReadonlyAPI.js";
import { computed as T, h as E, watch as D } from "vue";
import { uniqueId as O } from "lodash-es";
//#region src/ui/ARadio/ARadio.js
var k = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-search\" viewBox=\"0 0 16 16\">\n  <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\"/>\n</svg>", A = {
	name: "ARadio",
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
			default: () => O("a_radio_")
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
		isHide: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isModelArray: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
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
		modelUndefined: {
			type: [
				String,
				Number,
				Object,
				Array,
				Boolean
			],
			required: !1,
			default: null
		},
		modelValue: {
			type: [
				String,
				Number,
				Boolean,
				Array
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
			default: () => n({
				componentName: "ARadio",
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
		texts: {
			type: Object,
			required: !1,
			default: () => ({
				collapseClose: "_A_FIELDSET_COLLAPSE_CLOSE_",
				collapseOpen: "_A_FIELDSET_COLLAPSE_OPEN_",
				notElementsWithSearch: "_A_RADIO_HAS_NOT_ELEMENTS_WITH_SEARCH_",
				search: "_A_RADIO_SEARCH_"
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
		"update:modelValue",
		"updateData"
	],
	setup(e, t) {
		let { attributesToExcludeFromRender: n } = i(e), { componentStyleHide: r } = ee(e), { ariaDescribedbyLocal: a, changeModel: o, errorsId: s, helpTextId: c, htmlIdLocal: l, isErrors: u, labelDescriptionId: d, onFocusin: f, onFocusout: m, rootRef: E } = p(e, t), { textAfterLabel: O } = C(e), { dataFromRetrieve: k, dataFromServer: A, dataExtraLocal: j, dataKeyByKeyIdLocal: M, dataLocal: N, hasDataExtra: P } = b(e), { loadDataFromServer: F, loadDataFromServerForRetrieve: I, loadDataFromServerForSearchAPI: L, loadingDataFromServer: R, loadingSearchApi: z, onSearchInApi: B, searchApiLocal: V, updateUrlPropsComputed: H, urlPropsComputed: U } = _(e, {
			changeModel: o,
			dataExtraLocal: j,
			dataFromRetrieve: k,
			dataFromServer: A
		}), { loadingLocal: W } = x(e, { loadingDataFromServer: R });
		y(t, {
			dataKeyByKeyIdLocal: M,
			dataLocal: N
		});
		let { dataSort: G } = v(e, { data: N }), { dataGrouped: K, groupsForLever: q, hasKeyGroup: J, keyGroupArray: Y } = h(e, { data: G }), { dataGrouped: X, groupsForLever: Z } = h(e, { data: j }), Q = T(() => G.value.filter((e) => !e.__invalidEntry__)), re = T(() => G.value.filter((e) => e.__invalidEntry__)), { dataGrouped: ie, groupsForLever: ae } = h(e, { data: Q }), { hasNotElementsExtraWithSearch: oe, hasNotElementsWithSearch: se, idForButtonSearchOutside: ce, modelSearch: le, modelSearchLowerCase: ue, modelSearchOutside: de, onSearchOutside: fe, searching: pe, searchingElements: me, searchingElementsExtra: he, searchingGroups: ge, searchingGroupsWithSearchInGroup: _e, searchOutsideOrApi: ve, searchOutsideRef: ye, updateModelSearch: be, updateModelSearchOutside: $ } = S(e, t, {
			data: G,
			dataExtra: j,
			groupsForLever: q,
			groupsForLeverExtra: Z,
			htmlIdLocal: l,
			hasKeyGroup: J,
			keyGroupArray: Y,
			searchApiLocal: V,
			onSearchInApi: B
		}), { onChangeModelValue: xe } = w(e, {
			changeModel: o,
			dataKeyByKeyIdLocal: M
		}), { iconCollapse: Se, initIsCollapsedLocal: Ce, isCollapsedLocal: we, titleCollapse: Te, toggleCollapse: Ee } = g(e, t), { groupId: De } = te(e, { htmlIdLocal: l }), { modelValueItemReadonly: Oe } = ne(e, { dataKeyByKeyIdLocal: M });
		return D(U, H), Ce(), F(), L(), (!e.url || e.searchApi) && I(), {
			ariaDescribedbyLocal: a,
			attributesToExcludeFromRender: n,
			componentStyleHide: r,
			dataExtraLocal: j,
			dataExtraGrouped: X,
			dataGrouped: K,
			dataGroupedValid: ie,
			dataSort: G,
			errorsId: s,
			groupId: De,
			groupsForLever: q,
			groupsForLeverExtra: Z,
			groupsForLeverValid: ae,
			hasDataExtra: P,
			hasKeyGroup: J,
			hasNotElementsExtraWithSearch: oe,
			hasNotElementsWithSearch: se,
			helpTextId: c,
			htmlIdLocal: l,
			iconCollapse: Se,
			idForButtonSearchOutside: ce,
			invalidDataSort: re,
			isCollapsedLocal: we,
			isErrors: u,
			labelDescriptionId: d,
			loadingLocal: W,
			loadingSearchApi: z,
			modelSearch: le,
			modelSearchLowerCase: ue,
			modelSearchOutside: de,
			modelValueItemReadonly: Oe,
			onChangeModelValue: xe,
			onFocusin: f,
			onFocusout: m,
			onSearchOutside: fe,
			rootRef: E,
			searching: pe,
			searchingElements: me,
			searchingElementsExtra: he,
			searchingGroups: ge,
			searchingGroupsWithSearchInGroup: _e,
			searchOutsideOrApi: ve,
			searchOutsideRef: ye,
			textAfterLabel: O,
			titleCollapse: Te,
			toggleCollapse: Ee,
			updateModelSearch: be,
			updateModelSearchOutside: $,
			validDataSort: Q
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return E(f, {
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
			type: "radio"
		}, this.modelValueItemReadonly ? () => [E(o, {
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			dataItem: this.modelValueItemReadonly,
			itemIndex: -1,
			modelValue: this.modelValue,
			readonly: !0,
			slotAppendName: this.slotAppendName,
			slotName: this.slotName
		}, this.$slots)] : void 0);
		let n = this.invalidDataSort.length > 0, i = !!(this.validDataSort.length || this.hasDataExtra), p = () => n ? E("div", { class: "a_radio__invalid_entries" }, [
			i ? E("div", {
				class: "a_divider",
				"aria-hidden": !0
			}) : "",
			E(e, {
				alwaysTranslate: this.alwaysTranslate,
				class: "text-muted",
				tag: "strong",
				text: "_A_RADIO_GROUP_INVALID_ENTRIES_"
			}),
			E("div", { class: [
				"a_radio_data",
				{ a_btn_group: this.isButtonGroup },
				this.classDataParent,
				"text-muted"
			] }, [...this.invalidDataSort.map((e, n) => E(o, {
				key: e[t],
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				classButtonGroupDefault: this.classButtonGroupDefault,
				dataItem: e,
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
				slotName: this.slotName,
				slotAppendName: this.slotAppendName,
				onChangeModelValue: this.onChangeModelValue
			}, this.$slots))])
		]) : null;
		return E("div", {
			ref: "rootRef",
			...this.$attrs,
			style: this.componentStyleHide,
			type: void 0,
			onFocusin: this.onFocusin,
			onFocusout: this.onFocusout,
			...this.attributesToExcludeFromRender
		}, [E("div", { class: ["a_form_element__parent", { a_radio_inline: this.inline }] }, [
			E("div", { class: "a_form_element" }, [E("fieldset", {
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
				this.label || this.labelScreenReader ? E(a, {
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
					textScreenReader: this.labelScreenReader,
					textAfter: this.textAfterLabel
				}) : "",
				this.collapsible ? E(a, {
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
				E("div", {
					id: this.groupId,
					class: "a_fieldset__content"
				}, [
					E(d, {
						hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
						id: this.labelDescriptionId,
						alwaysTranslate: this.alwaysTranslate,
						html: this.labelDescription,
						extra: this.extra
					}),
					this.searchOutsideOrApi ? E("div", { class: "a_fieldset__search" }, [E("form", { onSubmit: this.onSearchOutside }, [E("div", { class: "input-group" }, [E(m, {
						alwaysTranslate: this.alwaysTranslate,
						label: this.texts?.search || "_A_RADIO_SEARCH_",
						inputClass: "a_select__element_clickable",
						modelValue: this.modelSearchOutside,
						modelUndefined: "",
						"onUpdate:modelValue": this.updateModelSearchOutside
					}), E(a, {
						alwaysTranslate: this.alwaysTranslate,
						"aria-disabled": this.loadingSearchApi,
						class: "a_btn a_btn_primary",
						disabled: this.disabled,
						iconLeft: k,
						type: "submit"
					})])])]) : "",
					this.search ? E(m, {
						alwaysTranslate: this.alwaysTranslate,
						class: "a_fieldset__search",
						label: this.texts?.search || "_A_RADIO_SEARCH_",
						modelValue: this.modelSearch,
						modelUndefined: "",
						"onUpdate:modelValue": this.updateModelSearch
					}) : "",
					this.loadingLocal ? E(c, { skeleton: r(this.skeleton, {
						title: !1,
						rows: 3
					}) }) : "",
					this.hasDataExtra ? E("div", { class: "a_radio__data_extra" }, [...this.hasKeyGroup ? [E(s, {
						id: `${this.htmlIdLocal}_extra_lev_0`,
						alwaysTranslate: this.alwaysTranslate,
						classButtonGroupDefault: this.classButtonGroupDefault,
						dataGrouped: this.dataExtraGrouped,
						disabled: this.disabled,
						groupsForLever: this.groupsForLeverExtra,
						isButtonGroup: this.isButtonGroup,
						isErrors: this.isErrors,
						isWidthAuto: this.isWidthAuto,
						keyDisabled: this.keyDisabled,
						keyTitle: this.keyTitle,
						keyTitleCallback: this.keyTitleCallback,
						levelIndex: 0,
						modelSearch: this.modelSearchLowerCase,
						modelValue: this.modelValue,
						searching: this.searching,
						searchingElements: this.searchingElementsExtra,
						searchingGroups: this.searchingGroups,
						searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
						searchTextInHtml: this.searchTextInHtml,
						slotAppendName: this.slotAppendName,
						slotName: this.slotName,
						type: "radio",
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)] : this.dataExtraLocal.map((e, n) => E(o, {
						key: e[t],
						id: this.htmlIdLocal,
						alwaysTranslate: this.alwaysTranslate,
						idSuffix: "extra",
						classButtonGroupDefault: this.classButtonGroupDefault,
						dataItem: e,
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
						slotName: this.slotName,
						slotAppendName: this.slotAppendName,
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)), this.hasNotElementsExtraWithSearch ? "" : E("div", {
						class: "a_divider",
						"aria-hidden": !0
					})]) : "",
					E("div", {}, this.hasKeyGroup ? [E(s, {
						id: `${this.htmlIdLocal}_lev_0`,
						alwaysTranslate: this.alwaysTranslate,
						classButtonGroupDefault: this.classButtonGroupDefault,
						dataGrouped: this.dataGroupedValid,
						disabled: this.disabled,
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
						searching: this.searching,
						searchingElements: this.searchingElements,
						searchingGroups: this.searchingGroups,
						searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
						searchTextInHtml: this.searchTextInHtml,
						slotAppendName: this.slotAppendName,
						slotName: this.slotName,
						type: "radio",
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)] : [E("div", { class: [
						"a_radio_data",
						{ a_btn_group: this.isButtonGroup },
						this.classDataParent
					] }, [...this.validDataSort.map((e, n) => E(o, {
						key: e[t],
						id: this.htmlIdLocal,
						alwaysTranslate: this.alwaysTranslate,
						classButtonGroupDefault: this.classButtonGroupDefault,
						dataItem: e,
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
						slotName: this.slotName,
						slotAppendName: this.slotAppendName,
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots))])]),
					p(),
					!this.dataSort.length || this.hasNotElementsWithSearch ? E(e, {
						alwaysTranslate: this.alwaysTranslate,
						class: "a_form__not_elements",
						text: this.texts?.notElementsWithSearch || "_A_RADIO_HAS_NOT_ELEMENTS_WITH_SEARCH_"
					}) : ""
				])
			])]),
			E(u, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && E(l, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
//#endregion
export { A as default };
