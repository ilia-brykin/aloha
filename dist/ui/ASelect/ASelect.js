import e from "../../AIcon/AIcon.js";
import t from "../../ATranslation/ATranslation.js";
import { AKeyId as n } from "../../const/AKeys.js";
import { getPropDefault as r } from "../../plugins/AComponentsPlugin.js";
import { mergeSkeleton as i } from "../../ASkeleton/utils/renderSkeleton.js";
import a from "../../ATooltip/compositionAPI/PopperContainerAPI.js";
import o from "../../const/placements.js";
import s from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import ee from "../../AElement/AElement.js";
import c from "../../AIcon/Icons/Close.js";
import l from "./ASelectElement/ASelectElement.js";
import u from "../ACheckboxRadioGroups/ACheckboxRadioGroups.js";
import d from "../../ACloak/ACloak.js";
import f from "../AErrorsText/AErrorsText.js";
import p from "../AFormHelpText/AFormHelpText.js";
import m from "../AFormLabelDescription/AFormLabelDescription.js";
import h from "../ALabel/ALabel.js";
import g from "../AFormReadonly/AFormReadonly.js";
import te from "../compositionApi/UiAPI.js";
import ne from "../compositionApi/UiStyleHideAPI.js";
import _ from "../AInput/AInput.js";
import v from "../compositionApi/UIDataGroupAPI.js";
import re from "../compositionApi/UiDataFromServerAPI.js";
import ie from "../compositionApi/UiDataSortAPI.js";
import ae from "../compositionApi/UiDataWatchEmitAPI.js";
import oe from "../compositionApi/UiDataWithKeyIdAndLabelAPI.js";
import se from "../compositionApi/UiLoadingAPI.js";
import ce from "../compositionApi/UiSearchAPI.js";
import le from "../compositionApi/UiLabelClickEventBusAPI.js";
import y from "../../AIcon/Icons/ChevronDown.js";
import ue from "../../compositionAPI/APopupAPI.js";
import b from "./ASelectLabelElement/ASelectLabelElement.js";
import x from "./ASelectValueCloseable/ASelectValueCloseable.js";
import de from "./compositionAPI/AttributesAPI.js";
import fe from "./compositionAPI/DisabledAPI.js";
import pe from "./compositionAPI/DividerAPI.js";
import me from "./compositionAPI/ExclusiveOptionsAPI.js";
import he from "./compositionAPI/ModeAPI.js";
import ge from "./compositionAPI/ModelAPI.js";
import _e from "./compositionAPI/ModelChangeAPI.js";
import ve from "./compositionAPI/SearchStatusAPI.js";
import ye from "./compositionAPI/SelectedFirstAPI.js";
import be from "./compositionAPI/SelectedTitleAPI.js";
import S from "./compositionAPI/SelectedVisibleAPI.js";
import xe from "./compositionAPI/ToggleAPI.js";
import { Teleport as C, computed as w, h as T, onBeforeUnmount as Se, onMounted as Ce, ref as we, toRef as Te, watch as Ee } from "vue";
import { take as E, uniqueId as D } from "lodash-es";
//#region src/ui/ASelect/ASelect.js
var O = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-check-lg\" viewBox=\"0 0 16 16\">\n  <path d=\"M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z\"/>\n</svg>", k = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-search\" viewBox=\"0 0 16 16\">\n  <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\"/>\n</svg>", A = {
	name: "ASelect",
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
		autocomplete: {
			type: String,
			required: !1,
			default: void 0
		},
		buttonClass: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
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
			default: () => r({
				componentName: "ASelect",
				propName: "caretIcon",
				defaultValue: y
			})
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		class: {
			type: [String, Object],
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "class"
			})
		},
		classMenuSearch: {
			type: [String, Object],
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "classMenuSearch",
				defaultValue: "a_select_menu_with_search"
			})
		},
		countMultiselect: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "countMultiselect",
				defaultValue: 4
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
			default: () => r({
				componentName: "ASelect",
				propName: "dataExtra",
				defaultValue: []
			})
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
		deselectable: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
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
		errorsClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		errorIcon: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		exceededItemsDeletable: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "exceededItemsDeletable",
				defaultValue: !0
			})
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		exclusiveOptionLabel: {
			type: String,
			required: !1,
			default: "_A_SELECT_EXCLUSIVE_"
		},
		exclusiveOptionValue: {
			type: [
				String,
				Number,
				Boolean
			],
			required: !1,
			default: "_exclusive_"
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
			default: () => D("a_ui_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		inBody: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "inBody",
				defaultValue: !0
			})
		},
		isCloseByButtonInvisibleInViewport: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "isCloseByButtonInvisibleInViewport",
				defaultValue: !0
			})
		},
		isCloseByClick: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "isCloseByClick"
			})
		},
		isDataSimpleArray: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "isDataSimpleArray",
				defaultValue: !1
			})
		},
		isDeselectAll: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "isDeselectAll",
				defaultValue: !1
			})
		},
		isExclusiveOptionEnabled: {
			type: Boolean,
			required: !1,
			default: !1,
			validator: (e, t) => t?.type === "multiselect" || e === !1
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
			default: () => r({
				componentName: "ASelect",
				propName: "isSelectAll",
				defaultValue: !1
			})
		},
		isSelectionCloseable: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "isSelectionCloseable",
				defaultValue: !0
			})
		},
		keyDisabled: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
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
			default: () => r({
				componentName: "ASelect",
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
			default: () => r({
				componentName: "ASelect",
				propName: "keyId",
				defaultValue: "value"
			})
		},
		keyLabel: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "keyLabel",
				defaultValue: "label"
			})
		},
		keyLabelCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		keyTitle: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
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
		labelNotFound: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "labelNotFound",
				defaultValue: "_A_SELECT_LABEL_NOT_FOUND_"
			})
		},
		loading: {
			type: Boolean,
			required: !1,
			default: !1
		},
		maxCountMultiselect: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "maxCountMultiselect"
			}),
			validator: (e) => e > 0
		},
		menuWidthType: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "menuWidthType",
				defaultValue: "as_button"
			}),
			validator: (e) => ["as_button", "by_content"].indexOf(e) !== -1
		},
		mode: {
			type: String,
			default: "default",
			validator: (e) => ["default", "one_per_group"].includes(e)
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
			type: [
				String,
				Number,
				Boolean,
				Array
			],
			required: !1,
			default: () => r({
				componentName: "ASelect",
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
			default: () => r({
				componentName: "ASelect",
				propName: "placement",
				defaultValue: "bottom-end"
			}),
			validator: (e) => o.indexOf(e) !== -1
		},
		popperContainerId: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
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
			default: () => r({
				componentName: "ASelect",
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
			default: () => r({
				componentName: "ASelect",
				propName: "search",
				defaultValue: !1
			})
		},
		searchApi: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "searchApi",
				defaultValue: !1
			})
		},
		searchApiKey: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "searchApiKey"
			})
		},
		searchInGroup: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		searchOutside: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "searchOutside",
				defaultValue: !1
			})
		},
		searchTextInHtml: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "searchTextInHtml",
				defaultValue: !1
			})
		},
		searchTimeout: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "searchTimeout",
				defaultValue: 0
			})
		},
		selectMenuClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		showNotFound: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "showNotFound",
				defaultValue: !0
			})
		},
		showSelectedFirst: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "showSelectedFirst",
				defaultValue: !1
			})
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		slotName: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "slotName"
			})
		},
		sortOrder: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "sortOrder"
			}),
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		sortOrderGroup: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "sortOrderGroup"
			}),
			validator: (e) => ["asc", "desc"].indexOf(e) !== -1
		},
		textDeselectAll: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "textDeselectAll",
				defaultValue: "_A_SELECT_DESELECT_ALL_"
			})
		},
		textSelectAll: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "textSelectAll",
				defaultValue: "_A_SELECT_SELECT_ALL_"
			})
		},
		translateData: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "translateData",
				defaultValue: !1
			})
		},
		translateGroup: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "translateGroup",
				defaultValue: !1
			})
		},
		type: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "ASelect",
				propName: "type",
				defaultValue: "select"
			}),
			validator: (e) => ["select", "multiselect"].indexOf(e) !== -1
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
		"blur",
		"focus",
		"onSearchOutside",
		"open",
		"update:modelValue",
		"updateData"
	],
	setup(e, t) {
		let n = we(!1), r = Te(e, "errorIcon"), { attributesToExcludeFromRender: i } = s(e), { componentStyleHide: o } = ne(e), { ariaDescribedbyLocal: ee, changeModel: c, clearModel: l, errorsId: u, helpTextId: d, htmlIdLocal: f, isErrors: p, labelDescriptionId: m, onBlur: h, onFocus: g, isLabelFloatLocal: _, isLabelInset: y } = te(e, t), b = w(() => !!(p.value && r.value)), { isModeOnePerGroup: x } = he(e), { closePopup: C, openPopup: T } = ue(), { dataAll: E, dataFromRetrieve: D, dataFromServer: O, dataExtraLocal: k, dataKeyByKeyIdLocal: A, dataLocal: j, hasDataExtra: De } = oe(e), { loadDataFromServer: Oe, loadDataFromServerForRetrieve: ke, loadDataFromServerForSearchAPI: Ae, loadingDataFromServer: je, loadingSearchApi: M, onSearchInApi: Me, searchApiLocal: Ne, updateUrlPropsComputed: Pe, urlPropsComputed: Fe } = re(e, {
			changeModel: c,
			dataExtraLocal: k,
			dataFromRetrieve: D,
			dataFromServer: O
		}), { loadingLocal: Ie } = se(e, { loadingDataFromServer: je }), { addPopperContainerInBody: Le, popperContainerIdSelector: Re } = a(e);
		ae(t, {
			dataKeyByKeyIdLocal: A,
			dataLocal: j
		});
		let { disabledAttribut: ze, disabledLocal: N, disabledLocalAttribut: Be, isExclusiveOptionSelected: Ve } = fe(e), { exclusiveOption: P, exclusiveDataKeyByKeyIdLocal: He } = me(e), { isModelLengthLimitExceeded: F, isModelValue: I, isMultiselect: L, limitExceededModelData: Ue, modelValueLength: R, modelValueMultiselectFiltered: z } = ge(e, { dataKeyByKeyIdLocal: A }), { ariaLabelledby: We, containerId: Ge, idForList: Ke, idForListbox: qe, tabindex: Je } = de(e, { htmlIdLocal: f }), { dataSort: B } = ie(e, { data: j }), { dataExtraWithoutSelected: V, dataSelected: H, dataWithoutSelected: U, exclusiveOptionWithoutSelected: W } = ye(e, {
			data: B,
			dataExtra: k,
			exclusiveOption: P
		}), { dataGrouped: Ye, groupsForLever: Xe, hasKeyGroup: G, keyGroupArray: K } = v(e, { data: U }), { dataGrouped: Ze, groupsForLever: Qe } = v(e, { data: V }), { groupsForLever: $e } = v(e, { data: B }), { groupsForLever: et } = v(e, { data: k }), { dataGrouped: tt } = v(e, { data: E }), q = w(() => U.value.filter((e) => !e.__invalidEntry__)), nt = w(() => U.value.filter((e) => e.__invalidEntry__)), { dataGrouped: rt, groupsForLever: it } = v(e, { data: q }), { hasNotElementsExclusiveWithSearch: at, hasNotElementsExtraWithSearch: ot, hasNotElementsWithSearch: st, idForButtonSearchOutside: ct, modelSearch: lt, modelSearchLowerCase: ut, modelSearchOutside: dt, onSearchOutside: ft, searching: J, searchingElements: Y, searchingElementsExclusive: X, searchingElementsExtra: Z, searchingGroupsWithSearchInGroup: Q, searchOutsideOrApi: pt, searchOutsideRef: mt, updateModelSearch: ht, updateModelSearchOutside: gt } = ce(e, t, {
			data: B,
			dataExtra: k,
			exclusiveOption: P,
			groupsForLever: $e,
			groupsForLeverExtra: et,
			hasKeyGroup: G,
			htmlIdLocal: f,
			keyGroupArray: K,
			onSearchInApi: Me,
			searchApiLocal: Ne
		}), { dataSelectedVisible: _t, searchingElementsSelected: vt, searchingGroupsVisible: yt } = S({
			dataSelected: H,
			keyGroupArray: K,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), bt = w(() => [
			...V.value,
			...U.value,
			W.value
		].filter(Boolean)), { dataSelectedVisible: xt } = S({
			dataSelected: bt,
			keyGroupArray: K,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), { dataSelectedVisible: St } = S({
			dataSelected: U,
			keyGroupArray: K,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), { searchingGroupsVisible: Ct } = S({
			dataSelected: V,
			keyGroupArray: K,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), { searchingGroupsVisible: wt } = S({
			dataSelected: q,
			keyGroupArray: K,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingGroupsWithSearchInGroup: Q
		}), { dataGrouped: Tt, groupsForLever: Et } = v(e, { data: _t }), { buttonRef: Dt, handleKeydown: Ot, isOpen: kt, menuParentRef: At, menuRef: jt, togglePopover: $, toggleRef: Mt } = xe(e, t, {
			closePopup: C,
			htmlIdLocal: f,
			openPopup: T
		}), { deleteExceededItems: Nt, onChangeModelValue: Pt, onDeselectAll: Ft, onKeydownDeselectAll: It, onKeydownSelectAll: Lt, onSelectAll: Rt } = _e(e, {
			changeModel: c,
			dataAll: E,
			dataGrouped: tt,
			dataKeyByKeyIdLocal: A,
			disabledLocal: N,
			isMultiselect: L,
			isModeOnePerGroup: x,
			togglePopover: $
		}), { hasSelectedTitle: zt, selectedTitle: Bt } = be(e, {
			dataKeyByKeyIdLocal: A,
			isModelLengthLimitExceeded: F,
			isModelValue: I,
			isModeOnePerGroup: x,
			isMultiselect: L,
			modelValueLength: R,
			modelValueMultiselectFiltered: z
		}), { isDividerSelectDeselectVisible: Vt } = pe(e, { isMultiselect: L }), { destroyEventBusClickLabel: Ht, initEventBusClickLabel: Ut } = le({
			htmlIdLocal: f,
			clickLabel: $
		});
		Ee(Fe, Pe), Ut(), Oe(), Ae(), (!e.url || e.searchApi) && ke(), Ce(() => {
			n.value = !0, Le({ className: "a_select_container" });
		}), Se(() => {
			Ht(), C({ id: f.value });
		});
		let Wt = w(() => !!(L.value && e.isSelectionCloseable)), Gt = (e) => {
			e.target.closest?.(".a_select__ul_closeable__item__btn") || $();
		}, Kt = (e) => {
			e.key === "Enter" && e.preventDefault();
		}, { searchStatusText: qt } = ve({
			loading: w(() => !!(M.value || e.loading)),
			menuRef: jt,
			modelSearch: w(() => ut.value || dt.value)
		});
		return {
			isLabelFloatLocal: _,
			isLabelInset: y,
			ariaDescribedbyLocal: ee,
			ariaLabelledby: We,
			attributesToExcludeFromRender: i,
			buttonRef: Dt,
			clearModel: l,
			componentStyleHide: o,
			containerId: Ge,
			dataExtraLocal: k,
			dataExtraGrouped: Ze,
			dataGrouped: Ye,
			dataSelected: H,
			dataSelectedGrouped: Tt,
			dataSelectedVisible: _t,
			dataWithoutSelected: U,
			dataWithoutSelectedVisible: St,
			dataOptionsWithoutSelectedVisible: xt,
			dataGroupedValid: rt,
			dataKeyByKeyIdLocal: A,
			dataLocal: j,
			dataSort: B,
			deleteExceededItems: Nt,
			disabledAttribut: ze,
			disabledLocal: N,
			disabledLocalAttribut: Be,
			errorsId: u,
			hasErrorIcon: b,
			exclusiveDataKeyByKeyIdLocal: He,
			exclusiveOption: P,
			exclusiveOptionWithoutSelected: W,
			groupsForLever: Xe,
			groupsForLeverExtra: Qe,
			groupsForLeverSelected: Et,
			groupsForLeverValid: it,
			handleKeydown: Ot,
			hasDataExtra: De,
			dataExtraWithoutSelected: V,
			hasKeyGroup: G,
			invalidDataSort: nt,
			hasNotElementsExclusiveWithSearch: at,
			hasNotElementsExtraWithSearch: ot,
			hasNotElementsWithSearch: st,
			hasSelectedTitle: zt,
			helpTextId: d,
			htmlIdLocal: f,
			idForButtonSearchOutside: ct,
			idForList: Ke,
			isDividerSelectDeselectVisible: Vt,
			isErrors: p,
			isExclusiveOptionSelected: Ve,
			isModelLengthLimitExceeded: F,
			isModelValue: I,
			isModeOnePerGroup: x,
			isMounted: n,
			isMultiselect: L,
			isOpen: kt,
			labelDescriptionId: m,
			limitExceededModelData: Ue,
			loadingLocal: Ie,
			loadingSearchApi: M,
			menuParentRef: At,
			menuRef: jt,
			modelSearch: lt,
			modelSearchLowerCase: ut,
			modelSearchOutside: dt,
			modelValueLength: R,
			modelValueMultiselectFiltered: z,
			onBlur: h,
			onChangeModelValue: Pt,
			onDeselectAll: Ft,
			onFocus: g,
			onKeydownDeselectAll: It,
			onKeydownSelectAll: Lt,
			onSearchOutside: ft,
			onSelectAll: Rt,
			popperContainerIdSelector: Re,
			searching: J,
			searchingElements: Y,
			searchingElementsExclusive: X,
			searchingElementsExtra: Z,
			searchingElementsSelected: vt,
			searchingGroupsExtraWithoutSelected: Ct,
			searchingGroupsSelected: yt,
			searchingGroupsValidWithoutSelected: wt,
			searchingGroupsWithSearchInGroup: Q,
			searchOutsideOrApi: pt,
			searchOutsideRef: mt,
			selectedTitle: Bt,
			isCloseableValues: Wt,
			onClickToggle: Gt,
			onKeydownSearch: Kt,
			tabindex: Je,
			togglePopover: $,
			toggleRef: Mt,
			idForListbox: qe,
			searchStatusText: qt,
			updateModelSearch: ht,
			updateModelSearchOutside: gt,
			validDataSort: q
		};
	},
	render() {
		if (!this.isRender || !this.isMounted) return null;
		if (this.readonly) return T(g, {
			...this.$attrs,
			valueParentClass: this.readonlyValueParentClass,
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			class: this.class,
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
			type: this.type
		}, this.isModelValue ? () => [this.isMultiselect ? this.modelValueMultiselectFiltered.length ? T("ul", {}, [this.modelValueMultiselectFiltered.map((e) => T(b, {
			key: e,
			alwaysTranslate: this.alwaysTranslate,
			data: this.dataKeyByKeyIdLocal[e] || {},
			labelNotFound: this.labelNotFound,
			showNotFound: this.showNotFound,
			slotName: this.slotName,
			tag: "li"
		}, this.$slots))]) : "" : T(b, {
			alwaysTranslate: this.alwaysTranslate,
			data: this.dataKeyByKeyIdLocal[this.modelValue] || {},
			labelNotFound: this.labelNotFound,
			showNotFound: this.showNotFound,
			slotName: this.slotName
		}, this.$slots)] : "");
		let r = this.invalidDataSort.length > 0, a = {
			id: this.htmlIdLocal,
			autocomplete: this.autocomplete,
			"aria-labelledby": this.ariaLabelledby,
			role: "combobox",
			tabindex: this.tabindex,
			"aria-haspopup": "listbox",
			"aria-expanded": this.isOpen,
			"aria-controls": this.idForListbox,
			"aria-required": this.required,
			"aria-disabled": this.disabledLocal,
			"aria-invalid": this.isErrors,
			"aria-describedby": this.ariaDescribedbyLocal,
			title: this.hasSelectedTitle ? this.selectedTitle : void 0,
			onKeydown: this.handleKeydown,
			onFocus: this.onFocus,
			onBlur: this.onBlur
		}, o = !!(this.validDataSort.length || this.exclusiveOptionWithoutSelected && !this.dataExtraWithoutSelected.length), s = () => r ? T("div", { class: "a_select__invalid_entries" }, [
			o && T("div", {
				class: "a_select__divider",
				"aria-hidden": !0
			}),
			T(t, {
				id: `${this.htmlIdLocal}_invalid_label`,
				alwaysTranslate: this.alwaysTranslate,
				class: "text-muted",
				tag: "strong",
				text: "_A_SELECT_GROUP_INVALID_ENTRIES_"
			}),
			T("div", {
				class: "text-muted",
				role: "group",
				"aria-labelledby": `${this.htmlIdLocal}_invalid_label`
			}, [...this.invalidDataSort.map((e, t) => T(l, {
				key: e[n],
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				dataItem: e,
				disabled: this.disabledLocal,
				itemIndex: this.validDataSort.length + t,
				keyDisabled: this.keyDisabled,
				keyDisabledCallback: this.keyDisabledCallback,
				modelSearch: this.modelSearchLowerCase,
				modelValue: this.modelValue,
				searching: this.searching,
				searchingElements: this.searchingElements,
				searchTextInHtml: this.searchTextInHtml,
				slotName: this.slotName,
				type: this.type,
				onChangeModelValue: this.onChangeModelValue
			}, this.$slots))])
		]) : null;
		return T("div", {
			...this.$attrs,
			class: this.class,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [T("div", { class: ["a_form_element__parent", {
			a_form_element__parent_float_has_error_icon: this.hasErrorIcon,
			a_select__parent_has_error_icon: this.hasErrorIcon,
			a_form_element__parent_float: this.isLabelFloatLocal,
			a_form_element__parent_inset: this.isLabelInset,
			a_form_element__parent_not_empty: this.isModelValue || this.isOpen
		}] }, [
			this.label && T(h, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				loading: this.loadingLocal,
				required: this.required,
				type: this.type,
				isError: this.isErrors
			}),
			T(m, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			T("div", { class: "a_form_element" }, [T("div", {
				id: this.containerId,
				ref: "ui_select",
				class: "a_select"
			}, [
				this.isCloseableValues ? T("div", {
					ref: "toggleRef",
					class: [
						this.buttonClassDefault,
						this.buttonClass,
						{
							disabled: this.disabled,
							a_select_toggle_closeable: !0,
							a_select_toggle_has_error_icon: this.hasErrorIcon,
							a_form_control_invalid: this.isErrors
						}
					],
					onClick: this.onClickToggle
				}, [
					this.hasErrorIcon ? T(e, {
						icon: this.errorIcon,
						class: "a_input__icon_error a_select__error_icon"
					}) : "",
					this.isModelValue && T("ul", { class: "a_select__ul_closeable" }, [E(this.modelValueMultiselectFiltered, this.countMultiselect).map((e, t) => T(x, {
						key: t,
						alwaysTranslate: this.alwaysTranslate,
						data: this.dataKeyByKeyIdLocal[e] || this.exclusiveDataKeyByKeyIdLocal[e] || {},
						disabled: this.disabled,
						keyGroup: this.keyGroup,
						keyGroupLabelCallback: this.keyGroupLabelCallback,
						labelNotFound: this.labelNotFound,
						showNotFound: this.showNotFound,
						mode: this.mode,
						slotName: this.slotName,
						translateGroup: this.translateGroup,
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)), this.isModelLengthLimitExceeded && T(x, {
						key: this.countMultiselect,
						alwaysTranslate: this.alwaysTranslate,
						data: this.limitExceededModelData,
						disabled: this.disabledLocal,
						keyGroup: this.keyGroup,
						keyGroupLabelCallback: this.keyGroupLabelCallback,
						mode: this.mode,
						hideDeleteButton: !this.exceededItemsDeletable,
						translateGroup: this.translateGroup,
						onChangeModelValue: this.deleteExceededItems
					})]),
					T("div", {
						...a,
						ref: "buttonRef",
						class: "a_select__combobox"
					}, [this.$slots.fixedPlaceholder ? this.$slots.fixedPlaceholder({
						dataKeyByKeyId: this.dataKeyByKeyIdLocal,
						modelValue: this.modelValue
					}) : this.isModelValue ? T(t, {
						alwaysTranslate: this.alwaysTranslate,
						class: "a_sr_only",
						tag: "span",
						text: "_A_SELECT_SELECTED_{{count}}_",
						extra: { count: this.modelValueLength }
					}) : T(t, {
						tag: "span",
						text: this.placeholder
					})]),
					this.hasCaret ? T("span", { class: "a_caret" }, [T(e, { icon: this.caretIcon })]) : ""
				]) : T("div", {
					...a,
					ref: "buttonRef",
					class: [
						this.buttonClassDefault,
						this.buttonClass,
						{
							disabled: this.disabled,
							a_select_toggle_has_error_icon: this.hasErrorIcon,
							a_form_control_invalid: this.isErrors
						}
					],
					onClick: this.togglePopover
				}, [
					this.hasErrorIcon ? T(e, {
						icon: this.errorIcon,
						class: "a_input__icon_error a_select__error_icon"
					}) : "",
					this.$slots.fixedPlaceholder ? this.$slots.fixedPlaceholder({
						dataKeyByKeyId: this.dataKeyByKeyIdLocal,
						modelValue: this.modelValue
					}) : this.isModelValue ? this.isMultiselect ? this.isSelectionCloseable ? T("ul", { class: "a_select__ul_closeable" }, [E(this.modelValueMultiselectFiltered, this.countMultiselect).map((e, t) => T(x, {
						key: t,
						alwaysTranslate: this.alwaysTranslate,
						data: this.dataKeyByKeyIdLocal[e] || this.exclusiveDataKeyByKeyIdLocal[e] || {},
						disabled: this.disabled,
						keyGroup: this.keyGroup,
						keyGroupLabelCallback: this.keyGroupLabelCallback,
						labelNotFound: this.labelNotFound,
						showNotFound: this.showNotFound,
						mode: this.mode,
						slotName: this.slotName,
						translateGroup: this.translateGroup,
						onChangeModelValue: this.onChangeModelValue
					}, this.$slots)), this.isModelLengthLimitExceeded && T(x, {
						key: this.countMultiselect,
						alwaysTranslate: this.alwaysTranslate,
						data: this.limitExceededModelData,
						disabled: this.disabledLocal,
						keyGroup: this.keyGroup,
						keyGroupLabelCallback: this.keyGroupLabelCallback,
						mode: this.mode,
						hideDeleteButton: !this.exceededItemsDeletable,
						translateGroup: this.translateGroup,
						onChangeModelValue: this.deleteExceededItems
					})]) : T("span", { class: "a_select__value__label" }, [this.isModelLengthLimitExceeded ? T(t, {
						alwaysTranslate: this.alwaysTranslate,
						text: "_A_SELECT_SELECTED_{{count}}_",
						extra: { count: this.modelValueLength }
					}) : this.modelValueMultiselectFiltered.map((e, t) => T("span", { key: t }, [T("span", null, t === 0 ? "" : ", "), T(b, {
						alwaysTranslate: this.alwaysTranslate,
						data: this.dataKeyByKeyIdLocal[e] || {},
						labelNotFound: this.labelNotFound,
						showNotFound: this.showNotFound,
						slotName: this.slotName
					}, this.$slots)]))]) : T(b, {
						alwaysTranslate: this.alwaysTranslate,
						data: this.dataKeyByKeyIdLocal[this.modelValue] || {},
						class: "a_select__value__label",
						labelNotFound: this.labelNotFound,
						showNotFound: this.showNotFound,
						slotName: this.slotName
					}, this.$slots) : T(t, {
						tag: "span",
						text: this.placeholder
					}),
					this.hasCaret ? T("span", { class: "a_caret" }, [T(e, { icon: this.caretIcon })]) : ""
				]),
				T(C, {
					to: this.popperContainerIdSelector,
					disabled: !this.inBody
				}, [T("div", {
					ref: "menuParentRef",
					id: this.idForList,
					style: this.isOpen ? "" : "display: none;",
					"aria-hidden": !this.isOpen
				}, [T("div", {
					ref: "menuRef",
					class: [
						"a_select_menu",
						{ a_select_menu_by_content: this.menuWidthType === "by_content" },
						this.selectMenuClass,
						this.search || this.searchOutsideOrApi ? this.classMenuSearch : void 0
					],
					onClick: (e) => e.stopPropagation()
				}, [
					this.searchOutsideOrApi && T("div", { class: "a_select__search" }, [T("form", { onSubmit: this.onSearchOutside }, [T("div", { class: "a_select__search__group" }, [T(_, {
						alwaysTranslate: this.alwaysTranslate,
						label: "_A_SELECT_SEARCH_",
						inputClass: "a_select__element_clickable",
						modelValue: this.modelSearchOutside,
						modelUndefined: "",
						"onUpdate:modelValue": this.updateModelSearchOutside
					}), T(ee, {
						alwaysTranslate: this.alwaysTranslate,
						"aria-disabled": this.loadingSearchApi,
						disabled: this.disabledLocal,
						class: "a_btn a_btn_primary a_select__element_clickable",
						type: "submit",
						iconLeft: k,
						loadingAlign: "left"
					})])])]),
					this.search && T("div", {
						class: "a_select__search",
						onKeydown: this.onKeydownSearch
					}, [T(_, {
						alwaysTranslate: this.alwaysTranslate,
						label: "_A_SELECT_SEARCH_",
						inputClass: "a_select__element_clickable",
						modelValue: this.modelSearch,
						modelUndefined: "",
						"onUpdate:modelValue": this.updateModelSearch
					})]),
					(this.searchOutsideOrApi || this.search) && T("div", {
						class: "a_select__divider",
						"aria-hidden": !0
					}),
					T("div", { class: "a_select_menu__child" }, [
						this.isMultiselect && this.isSelectAll && T("div", {
							class: ["a_select__menu__link a_select__menu__link_selected a_select__element_clickable", { a_select__menu__link_disabled: this.disabledLocal }],
							disabled: this.disabledLocalAttribut,
							"aria-disabled": this.disabledLocal ? "true" : void 0,
							role: "button",
							tabindex: "-1",
							onClick: this.onSelectAll,
							onKeydown: this.onKeydownSelectAll
						}, [T("span", { class: "a_select__menu__link__icon_box" }, [T(e, { icon: O })]), T(t, {
							html: this.textSelectAll,
							tag: "span"
						})]),
						this.isMultiselect && this.isDeselectAll && T("div", {
							class: ["a_select__menu__link a_select__menu__link_selected a_select__element_clickable", { a_select__menu__link_disabled: this.disabled }],
							disabled: this.disabledAttribut,
							"aria-disabled": this.disabled ? "true" : void 0,
							role: "button",
							tabindex: "-1",
							onClick: this.onDeselectAll,
							onKeydown: this.onKeydownDeselectAll
						}, [T("span", { class: "a_select__menu__link__icon_box" }, [T(e, { icon: c })]), T(t, {
							html: this.textDeselectAll,
							tag: "span"
						})]),
						this.isDividerSelectDeselectVisible && T("div", {
							class: "a_select__divider",
							"aria-hidden": !0
						}),
						this.loadingLocal || this.loadingSearchApi ? T(d, { skeleton: i(this.skeleton, {
							title: !1,
							rows: 1
						}) }) : "",
						T("div", {
							id: this.idForListbox,
							class: "a_select__listbox",
							role: "listbox",
							"aria-labelledby": this.ariaLabelledby,
							"aria-multiselectable": this.isMultiselect ? "true" : void 0
						}, [
							!!this.dataSelectedVisible.length && T("div", { class: "a_select__selected_first" }, [...this.hasKeyGroup ? [T(u, {
								id: `${this.htmlIdLocal}_selected_lev_0`,
								alwaysTranslate: this.alwaysTranslate,
								dataGrouped: this.dataSelectedGrouped,
								disabled: this.disabled,
								groupsForLever: this.groupsForLeverSelected,
								isErrors: this.isErrors,
								keyDisabled: this.keyDisabled,
								keyDisabledCallback: this.keyDisabledCallback,
								levelIndex: 0,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								searching: this.searching,
								searchingElements: this.searchingElementsSelected,
								searchingGroups: this.searchingGroupsSelected,
								searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
								searchTextInHtml: this.searchTextInHtml,
								slotName: this.slotName,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots)] : this.dataSelectedVisible.map((e, t) => T(l, {
								key: e._a_id,
								id: this.htmlIdLocal,
								alwaysTranslate: this.alwaysTranslate,
								dataItem: e,
								disabled: this.disabled,
								itemIndex: t,
								keyDisabled: this.keyDisabled,
								keyDisabledCallback: this.keyDisabledCallback,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								searching: this.searching,
								searchingElements: this.searchingElementsSelected,
								searchTextInHtml: this.searchTextInHtml,
								slotName: this.slotName,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots))]),
							!!this.dataSelectedVisible.length && !!this.dataOptionsWithoutSelectedVisible.length && T("div", {
								class: "a_select__divider",
								"aria-hidden": !0
							}),
							this.isMultiselect && this.exclusiveOptionWithoutSelected && T("div", {}, [T(l, {
								key: this.exclusiveOptionValue,
								id: this.htmlIdLocal,
								alwaysTranslate: !0,
								dataItem: this.exclusiveOptionWithoutSelected,
								disabled: !1,
								itemIndex: 0,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								searching: this.searching,
								searchingElements: this.searchingElementsExclusive,
								searchTextInHtml: this.searchTextInHtml,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots)]),
							!!this.dataExtraWithoutSelected.length && T("div", {}, [...this.hasKeyGroup ? [T(u, {
								id: `${this.htmlIdLocal}_extra_lev_0`,
								alwaysTranslate: this.alwaysTranslate,
								dataGrouped: this.dataExtraGrouped,
								disabled: this.disabledLocal,
								groupsForLever: this.groupsForLeverExtra,
								isErrors: this.isErrors,
								keyDisabled: this.keyDisabled,
								keyDisabledCallback: this.keyDisabledCallback,
								levelIndex: 0,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								searching: this.searching,
								searchingElements: this.searchingElementsExtra,
								searchingGroups: this.searchingGroupsExtraWithoutSelected,
								searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
								searchTextInHtml: this.searchTextInHtml,
								slotName: this.slotName,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots)] : this.dataExtraWithoutSelected.map((e, t) => T(l, {
								key: e._a_id,
								id: this.htmlIdLocal,
								alwaysTranslate: this.alwaysTranslate,
								dataItem: e,
								disabled: this.disabledLocal,
								searching: this.searching,
								searchingElements: this.searchingElementsExtra,
								searchTextInHtml: this.searchTextInHtml,
								itemIndex: this.isExclusiveOptionEnabled ? t + 1 : t,
								keyDisabled: this.keyDisabled,
								keyDisabledCallback: this.keyDisabledCallback,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								slotName: this.slotName,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots)), !!this.dataWithoutSelectedVisible.length && !this.hasNotElementsExtraWithSearch && !this.hasNotElementsExclusiveWithSearch && T("div", {
								class: "a_select__divider",
								"aria-hidden": !0
							})]),
							T("div", {}, this.hasKeyGroup ? [T(u, {
								id: `${this.htmlIdLocal}_lev_0`,
								alwaysTranslate: this.alwaysTranslate,
								dataGrouped: this.dataGroupedValid,
								disabled: this.disabledLocal,
								groupsForLever: this.groupsForLeverValid,
								isErrors: this.isErrors,
								keyDisabled: this.keyDisabled,
								keyDisabledCallback: this.keyDisabledCallback,
								levelIndex: 0,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								searching: this.searching,
								searchingElements: this.searchingElements,
								searchingGroups: this.searchingGroupsValidWithoutSelected,
								searchingGroupsWithSearchInGroup: this.searchingGroupsWithSearchInGroup,
								searchTextInHtml: this.searchTextInHtml,
								slotName: this.slotName,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots)] : [T("div", {}, [...this.validDataSort.map((e, t) => T(l, {
								key: e[n],
								id: this.htmlIdLocal,
								alwaysTranslate: this.alwaysTranslate,
								dataItem: e,
								disabled: this.disabledLocal,
								itemIndex: t,
								keyDisabled: this.keyDisabled,
								keyDisabledCallback: this.keyDisabledCallback,
								modelSearch: this.modelSearchLowerCase,
								modelValue: this.modelValue,
								searching: this.searching,
								searchingElements: this.searchingElements,
								searchTextInHtml: this.searchTextInHtml,
								slotName: this.slotName,
								type: this.type,
								onChangeModelValue: this.onChangeModelValue
							}, this.$slots))])]),
							s()
						]),
						!this.dataWithoutSelected.length && !this.dataExtraWithoutSelected.length && !this.exclusiveOptionWithoutSelected && !this.dataSelected.length || this.hasNotElementsWithSearch ? T(t, {
							alwaysTranslate: this.alwaysTranslate,
							class: "a_form__not_elements",
							text: "_A_SELECT_HAS_NOT_ELEMENTS_WITH_SEARCH_"
						}) : ""
					])
				])])]),
				T("span", {
					class: "a_sr_only",
					"aria-live": "polite"
				}, this.searchStatusText)
			])]),
			T(p, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && T(f, {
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
