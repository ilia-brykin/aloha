import e from "../ATranslation/ATranslation.js";
import { getPropDefault as t } from "../plugins/AComponentsPlugin.js";
import { mergeSkeleton as n } from "../ASkeleton/utils/renderSkeleton.js";
import r from "../ALoading/ALoading.js";
import i from "../AGet/AGet.js";
import a from "../APagination/APagination.js";
import { getRowIdOrIndex as o } from "./utils/utils.js";
import s from "./ATableGroupedHeader/ATableGroupedHeader.js";
import c from "./ATableHeader/ATableHeader.js";
import l from "./ATablePreviewRight/ATablePreviewRight.js";
import u from "./ATableTopPanel/ATableTopPanel.js";
import d from "./ATableTr/ATableTr.js";
import ee from "./compositionAPI/ColumnActionAPI.js";
import te from "./compositionAPI/ColumnsAPI.js";
import ne from "./compositionAPI/ColumnsGroupedAPI.js";
import re from "./compositionAPI/ColumnsOrderingAPI.js";
import ie from "./compositionAPI/CountAPI.js";
import ae from "./compositionAPI/FocusTableAPI.js";
import oe from "./compositionAPI/InitAPI.js";
import f from "./compositionAPI/LimitOffsetAPI.js";
import p from "./compositionAPI/MobileColumnsAPI.js";
import m from "./compositionAPI/MultipleActionAPI.js";
import h from "./compositionAPI/PreviewAPI.js";
import g from "./compositionAPI/RowsAPI.js";
import se from "./compositionAPI/ScrollControlAPI.js";
import ce from "./compositionAPI/SimpleTableAPI.js";
import le from "./compositionAPI/SortAPI.js";
import ue from "./compositionAPI/SortChangeAPI.js";
import de from "./compositionAPI/StickyAPI.js";
import fe from "./compositionAPI/TableAttributesAPI.js";
import pe from "./compositionAPI/TableColumnsVisibleFunctionAPI.js";
import me from "./compositionAPI/TextsAPI.js";
import he from "./compositionAPI/VariablesAPI.js";
import ge from "./compositionAPI/ViewsAPI.js";
import _e from "./compositionAPI/WidthAPI.js";
import { PaginationModesAPI as ve } from "./compositionAPI/PaginationModesAPI.js";
import { computed as _, h as v, provide as y, watch as b } from "vue";
import { isInteger as x, uniqueId as S } from "lodash-es";
//#region src/ATable/ATable.js
var C = {
	name: "ATable",
	props: {
		additionalSortingColumns: {
			type: Array,
			required: !1,
			default: () => []
		},
		clearSelectedRowsOnDataChange: {
			type: Boolean,
			required: !1,
			default: !0
		},
		columnActionsOnePlusDropdownOptions: {
			type: Object,
			required: !1,
			default: () => ({
				actionsClasses: ["a_btn a_btn_primary a_text_truncate"],
				btnGroupClass: "a_btn_group a_btn_group_table",
				hasDividerBeforeDropdown: !1,
				indexFirstDropdownAction: 1,
				indexFirstDropdownActionMobile: 1,
				minDropdownActions: 1
			})
		},
		columnActionsView: {
			type: String,
			required: !1,
			default: "dropdown",
			validator: (e) => [
				"onePlusDropdown",
				"onePlusDropdownEmptyPlace",
				"dropdown"
			].indexOf(e) !== -1
		},
		columnActionsWidth: {
			type: Number,
			required: !1,
			default: void 0
		},
		columnActionsWidthDefaults: {
			type: Object,
			required: !1,
			default: () => ({
				default: 170,
				min: 50,
				onePlusDropdown: 320,
				onePlusDropdownMin: 200,
				btnGroupMaxWidth: 180
			})
		},
		columnActionsWidthMin: {
			type: Number,
			required: !1,
			default: void 0
		},
		columns: {
			type: Array,
			required: !0
		},
		columnsDefaultValue: {
			type: [String, Number],
			required: !1,
			default: ""
		},
		columnWidthDefault: {
			type: Number,
			required: !1,
			default: 250
		},
		countAllRows: {
			type: Number,
			required: !1,
			default: void 0
		},
		countVisibleMobileColumns: {
			type: Number,
			required: !1,
			default: 4,
			validator: (e) => e > 0
		},
		borderType: {
			type: String,
			required: !1,
			default: () => t({
				componentName: "ATable",
				propName: "borderType",
				defaultValue: "bordered"
			}),
			validator: (e) => ["bordered", "innerBordered"].indexOf(e) !== -1
		},
		data: {
			type: [
				Array,
				Object,
				Promise
			],
			required: !1
		},
		disabledActions: {
			type: Boolean,
			required: !1
		},
		disabledMultipleActions: {
			type: Boolean,
			required: !1
		},
		disabledOptions: {
			type: Boolean,
			required: !1
		},
		disabledPreview: {
			type: Boolean,
			required: !1
		},
		disabledPreviewRowCallback: {
			type: Function,
			required: !1
		},
		disabledRowActions: {
			type: Boolean,
			required: !1
		},
		disabledSort: {
			type: Boolean,
			required: !1
		},
		disabledViews: {
			type: Boolean,
			required: !1
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		hasMobile: {
			type: Boolean,
			required: !1,
			default: !0
		},
		hasScrollClass: {
			type: Boolean,
			required: !1,
			default: !0
		},
		id: {
			type: String,
			required: !1,
			default: () => S("a_table")
		},
		isActionColumnVisible: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isActionIconVisible: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isColumnsDnd: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isLabelVisible: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isLoadingMultipleActions: {
			type: Boolean,
			required: !1
		},
		isLoadingOptions: {
			type: Boolean,
			required: !1
		},
		isLoadingTable: {
			type: Boolean,
			required: !1
		},
		isQuickSearch: {
			type: Boolean,
			required: !1
		},
		isSimpleTable: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isStriped: {
			type: Boolean,
			required: !1,
			default: () => t({
				componentName: "ATable",
				propName: "isStriped",
				defaultValue: !1
			})
		},
		resizeDebounce: {
			type: Number,
			required: !1,
			default: 300
		},
		isSortingMultiColumn: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isSortingOutside: {
			type: Boolean,
			required: !1
		},
		isTree: {
			type: Boolean,
			required: !1
		},
		isTreeCollapsible: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isTreeOpened: {
			type: Boolean,
			required: !1
		},
		keyCountAllRowsInData: {
			type: String,
			required: !1,
			default: "count"
		},
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		keyChildren: {
			type: String,
			required: !1,
			default: "children"
		},
		label: {
			type: [String, Number],
			required: !1,
			default: ""
		},
		labelClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		labelTag: {
			type: String,
			required: !1,
			default: "h2"
		},
		modelColumnsOrdering: {
			type: Array,
			required: !1,
			default: () => []
		},
		modelColumnsVisible: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelIsTableWithoutScrollStart: {
			type: Boolean,
			required: !1,
			default: !1
		},
		modelQuickSearch: {
			type: String,
			required: !1,
			default: ""
		},
		modelSort: {
			type: [String, Array],
			required: !1,
			default: () => []
		},
		modelView: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		multipleActions: {
			type: Array,
			required: !1,
			default: () => []
		},
		offsetStart: {
			type: Number,
			required: !1,
			default: 0
		},
		pagination: {
			type: Object,
			required: !1,
			default: () => ({
				use: !1,
				maxPages: 5,
				limitsPerPage: [],
				limitStart: 10,
				disabled: !1,
				isOutside: !1,
				outside: !1,
				position: "bottom",
				modes: {
					desktop: {
						pagination: {
							mode: "normal",
							position: 0
						},
						perPage: {
							mode: "inline",
							position: 1
						}
					},
					mobile: { pagination: { mode: "loadMore" } }
				}
			})
		},
		preview: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => ["right", "down"].indexOf(e) !== -1
		},
		previewBoxWidth: {
			type: Number,
			required: !1,
			default: 300
		},
		previewStyles: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		rowActions: {
			type: Array,
			required: !1,
			default: () => []
		},
		rowActionsClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		rowActionsSticky: {
			type: Boolean,
			required: !1,
			default: !0
		},
		rowClass: {
			type: [
				String,
				Object,
				Function
			],
			required: !1,
			default: void 0
		},
		rowsCountRenderPerTick: {
			type: Number,
			required: !1,
			default: 25,
			validator: (e) => x(e) && e >= 0
		},
		rowsFooter: {
			type: Array,
			required: !1,
			default: () => []
		},
		showCount: {
			type: Boolean,
			required: !1,
			default: !0
		},
		showFirstSortingSequenceNumber: {
			type: Boolean,
			required: !1,
			default: !1
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => t({
				componentName: "ATable",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		sortingMultiColumnKey: {
			type: String,
			required: !1,
			default: "shift",
			validator: (e) => [
				"shift",
				"ctrl",
				"alt"
			].indexOf(e) !== -1
		},
		sortingSequenceNumberClass: {
			type: [String, Object],
			required: !1,
			default: "a_badge"
		},
		tableActions: {
			type: Array,
			required: !1,
			default: () => []
		},
		tableActionsIndexFirstDropdownAction: {
			type: Number,
			required: !1,
			default: -1
		},
		tableActionsIndexFirstDropdownActionMobile: {
			type: Number,
			required: !1,
			default: 0
		},
		texts: {
			type: Object,
			required: !1,
			default: () => ({ empty: "_A_TABLE_EMPTY_TEXT_" })
		},
		useAdditionalSorting: {
			type: Boolean,
			required: !1,
			default: !0
		},
		useViewSlot: {
			type: Boolean,
			required: !1
		},
		useRem: {
			type: Boolean,
			required: !1,
			default: !0
		},
		valuesForColumnDefault: {
			type: Array,
			required: !1,
			default: () => [
				null,
				void 0,
				""
			]
		},
		views: {
			type: Array,
			required: !1,
			default: () => []
		}
	},
	emits: [
		"changeColumnsOrdering",
		"changeColumnsVisible",
		"changeLimit",
		"changeOffset",
		"changeSorting",
		"mouseupResizePreviewRight",
		"initTable",
		"togglePreview",
		"toggleMultipleActions",
		"update:modelColumnsOrder",
		"update:modelColumnsVisible",
		"update:modelQuickSearch",
		"updateModelIsTableWithoutScroll",
		"updateView"
	],
	provide() {
		return {
			changeModelColumnsVisible: this.changeModelColumnsVisible,
			columnActionsOnePlusDropdownOptions: _(() => this.columnActionsOnePlusDropdownOptions),
			columns: _(() => this.columns),
			columnsDefaultValue: _(() => this.columnsDefaultValue),
			isLoadingOptions: _(() => this.isLoadingOptions),
			isLoadingTable: _(() => this.isLoadingTable),
			keyId: _(() => this.keyId),
			rowActions: _(() => this.rowActions),
			tableId: _(() => this.id),
			valuesForColumnDefault: _(() => this.valuesForColumnDefault),
			useRem: _(() => this.useRem)
		};
	},
	setup(e, t) {
		let { columnActionsWidthDefaultsRemLocal: n, columnActionsWidthMinRemLocal: r, columnActionsWidthRemLocal: i, columnWidthDefaultRemLocal: a, previewBoxWidthRemLocal: o } = _e(e), { initModelIsTableWithoutScroll: s, isActionColumnVisibleLocal: c, isActionIconVisibleLocal: l, isColumnsDndLocal: u, isMobile: d, modelIsTableWithoutScroll: _, modelIsTableWithoutScrollComputed: v } = ce(e), { columnsScrollInvisible: x, currentMultipleActions: S, indexFirstScrollInvisibleColumn: C, isMultipleActionsActive: w, modelColumnsVisibleLocal: T, tableGrandparentRef: E, tableRef: D } = he(e), { scrollToTable: O, setFocusToTable: k } = ae({ tableRef: D }), { hasViews: A, initViewCurrent: j, isViewTableVisible: M, updateViewCurrent: N, viewCurrent: P } = ge(e, t, { closePreviewAll: Q }), { dataSorted: F, initModelSort: ye, modelSortLocal: I, useAdditionalSortingLocal: be } = le(e, { viewCurrent: P }), { columnsOrderedFromSimpleTable: xe, renderedGroupedColumns: Se } = ne(e, {
			modelSort: I,
			slots: t.slots
		}), { columnIdsGroupByLocked: Ce, columnsFilteredForRender: L, columnsFilteredForRenderIndexesMapping: we, columnsOrdered: R, countNotHiddenColumns: Te } = te(e, {
			columnsScrollInvisible: x,
			indexFirstScrollInvisibleColumn: C,
			modelColumnsVisibleLocal: T,
			modelIsTableWithoutScrollComputed: v,
			columnsOrderedFromSimpleTable: xe
		}), { changeLimit: Ee, changeOffset: De, initLocalVars: Oe, limit: z, offset: B, usePaginationBottom: ke, usePaginationLocal: V, usePaginationTop: Ae } = f(e, t, {
			closePreviewAll: Q,
			scrollToTable: O,
			setFocusToTable: k,
			viewCurrent: P
		}), { addRow: je, dataFiltered: Me, deleteRow: Ne, hasRows: Pe, rowsLocal: H, rowsLocalAll: U, rowsLocalLength: W, stopRenderRows: Fe, updateRow: Ie } = g(e, {
			currentMultipleActions: S,
			dataSorted: F,
			isMultipleActionsActive: w,
			limit: z,
			offset: B,
			onDataChange: wt,
			setEmptySelectedRowsIndexes: $,
			usePaginationLocal: V
		}), { countAllRowsLocal: Le, countAllRowsSelectable: Re } = ie(e, { data: Me }), { columnActionsBtnGroupMaxWidthStyle: ze, columnActionsWidthLocal: G, columnActionsWidthMinLocal: K, isColumnActionWide: Be } = ee(e, {
			columnActionsWidthDefaultsRemLocal: n,
			columnActionsWidthMinRemLocal: r,
			columnActionsWidthRemLocal: i,
			isMobile: d,
			rowsLocal: H
		}), { aTableRef: q, changeModelIsTableWithoutScroll: Ve, checkVisibleColumns: J, columnsVisibleAdditionalSpaceForOneGrow: He, onWatchMobileScrollControl: Ue } = se(e, t, {
			columnActionsWidthLocal: G,
			columnActionsWidthMinLocal: K,
			columnsOrdered: R,
			columnsScrollInvisible: x,
			columnWidthDefaultRemLocal: a,
			indexFirstScrollInvisibleColumn: C,
			isMobile: d,
			isMultipleActionsActive: w,
			modelColumnsVisibleLocal: T,
			modelIsTableWithoutScroll: _,
			modelIsTableWithoutScrollComputed: v
		}), { changeColumnsOrdering: We, checkColumnsOrdering: Ge } = re(e, t, {
			checkVisibleColumns: J,
			columnIdsGroupByLocked: Ce,
			columnsFilteredForRenderIndexesMapping: we
		}), { isRowActionsStickyLocal: Ke } = de(e, {
			isMobile: d,
			modelIsTableWithoutScrollComputed: v
		}), { areAllRowsSelected: qe, areAllVisibleRowsSelected: Je, areSomeRowsSelected: Ye, closeMultipleActionsActive: Xe, hasMultipleActions: Ze, selectedRows: Qe, selectedRowsIndexes: $e, setEmptySelectedRowsIndexes: et, setSelectedRowsIndexes: tt, toggleBtnAllRows: nt, toggleMultipleActionsActive: rt } = m(e, t, {
			checkVisibleColumns: J,
			currentMultipleActions: S,
			isMultipleActionsActive: w,
			rowsLocalAll: U,
			rowsLocalLength: W
		}), { changeModelColumnsVisible: it } = pe(e, t, {
			modelColumnsVisibleLocal: T,
			checkVisibleColumns: J
		}), { closePreview: at, closePreviewAll: ot, closePreviewOnDataChange: st, hasPreview: ct, isPreviewDown: lt, isPreviewRightOpen: ut, onTogglePreview: Y, mousedownResizePreviewRight: dt, mousemoveResizePreviewRight: ft, mouseupResizePreviewRight: pt, previewDownRowIds: mt, previewRightRowIndex: X, previewRightRowIndexLast: Z, togglePreviewResize: ht } = h(e, t, {
			aTableRef: q,
			isMobile: d,
			previewBoxWidthRemLocal: o,
			rowsLocalAll: U,
			tableGrandparentRef: E
		}), { tableChildRole: gt, tableLabelId: _t, tableRoleAttributes: vt } = fe(e, {
			countNotHiddenColumns: Te,
			isMobile: d
		}), { allVisibleMobileColumns: yt } = p({
			columnsOrdered: R,
			isMobile: d,
			modelColumnsVisibleLocal: T
		}), { changeModelSort: bt } = ue(e, t, {
			modelSortLocal: I,
			closePreviewAll: Q
		}), { paginationModes: xt } = ve(e, { isMobile: d }), { initTable: St } = oe(e, t, {
			checkColumnsOrdering: Ge,
			checkVisibleColumns: J,
			modelColumnsVisibleLocal: T
		}), { emptyText: Ct } = me(e);
		function Q() {
			ot();
		}
		function wt({ oldRows: e, newRows: t }) {
			st({
				oldRows: e,
				newRows: t
			});
		}
		function $() {
			et();
		}
		return b(d, (e) => {
			Ue(e), Q();
		}), b(Be, (e, t) => {
			e !== t && J();
		}), y("changeModelIsTableWithoutScroll", Ve), y("changeModelSort", bt), y("columnsOrdered", R), y("columnsFilteredForRender", L), y("columnsScrollInvisible", x), y("columnWidthDefault", a), y("columnsVisibleAdditionalSpaceForOneGrow", He), y("columnActionsWidthLocal", G), y("columnActionsWidthMinLocal", K), y("currentMultipleActions", S), y("hasPreview", ct), y("isPreviewDown", lt), y("indexFirstScrollInvisibleColumn", C), y("isActionColumnVisible", c), y("isActionIconVisible", l), y("isColumnsDnd", u), y("isMobile", d), y("isMultipleActionsActive", w), y("modelIsTableWithoutScroll", v), y("onTogglePreview", Y), y("previewRightRowIndex", X), y("previewRightRowIndexLast", Z), y("rowsLocalAll", U), y("modelColumnsVisibleLocal", T), y("changeColumnsOrdering", We), Oe(), s(), j(), St(), ye(), {
			addRow: je,
			allVisibleMobileColumns: yt,
			areAllRowsSelected: qe,
			areAllVisibleRowsSelected: Je,
			areSomeRowsSelected: Ye,
			aTableRef: q,
			changeLimit: Ee,
			changeModelColumnsVisible: it,
			changeOffset: De,
			checkVisibleColumns: J,
			closeMultipleActionsActive: Xe,
			closePreview: at,
			closePreviewAll: Q,
			columnActionsBtnGroupMaxWidthStyle: ze,
			columnsFilteredForRender: L,
			columnsOrdered: R,
			countAllRowsLocal: Le,
			countAllRowsSelectable: Re,
			deleteRow: Ne,
			emptyText: Ct,
			hasMultipleActions: Ze,
			hasRows: Pe,
			hasViews: A,
			isMobile: d,
			isMultipleActionsActive: w,
			isPreviewRightOpen: ut,
			isRowActionsStickyLocal: Ke,
			isViewTableVisible: M,
			limit: z,
			modelColumnsVisibleLocal: T,
			modelIsTableWithoutScrollComputed: v,
			modelSortLocal: I,
			mousedownResizePreviewRight: dt,
			mousemoveResizePreviewRight: ft,
			mouseupResizePreviewRight: pt,
			offset: B,
			onTogglePreview: Y,
			paginationModes: xt,
			previewDownRowIds: mt,
			previewRightRowIndex: X,
			renderedGroupedColumns: Se,
			rowsLocal: H,
			rowsLocalAll: U,
			rowsLocalLength: W,
			selectedRows: Qe,
			selectedRowsIndexes: $e,
			setEmptySelectedRowsIndexes: $,
			setSelectedRowsIndexes: tt,
			stopRenderRows: Fe,
			tableChildRole: gt,
			tableGrandparentRef: E,
			tableLabelId: _t,
			tableRef: D,
			tableRoleAttributes: vt,
			toggleBtnAllRows: nt,
			toggleMultipleActionsActive: rt,
			togglePreviewResize: ht,
			updateRow: Ie,
			updateViewCurrent: N,
			useAdditionalSortingLocal: be,
			usePaginationBottom: ke,
			usePaginationLocal: V,
			usePaginationTop: Ae,
			viewCurrent: P
		};
	},
	data() {
		return {
			resolved: void 0,
			error: void 0
		};
	},
	computed: { hasRowsFooter() {
		return this.rowsFooter.length > 0;
	} },
	methods: { updateModelQuickSearch(e) {
		this.$emit("update:modelQuickSearch", e);
	} },
	render() {
		return v("div", {
			ref: "tableGrandparentRef",
			class: ["a_table__grandparent", {
				a_table_mobile: this.isMobile,
				a_table__grandparent_without_scroll: !this.hasScrollClass
			}]
		}, [this.$slots.tablePrepend && this.$slots.tablePrepend({ id: this.id }), v("div", {
			ref: "aTableRef",
			class: ["a_table__parent", { a_table__parent_scrollable: this.hasScrollClass && !this.modelIsTableWithoutScrollComputed }]
		}, [
			v(u, {
				additionalSortingColumns: this.additionalSortingColumns,
				areAllRowsSelected: this.areAllRowsSelected,
				areSomeRowsSelected: this.areSomeRowsSelected,
				closeMultipleActionsActive: this.closeMultipleActionsActive,
				countAllRows: this.countAllRowsLocal,
				countAllRowsSelectable: this.countAllRowsSelectable,
				disabledActions: this.disabledActions,
				disabledMultipleActions: this.disabledMultipleActions,
				disabledSort: this.disabledSort,
				disabledViews: this.disabledViews,
				extra: this.extra,
				hasViews: this.hasViews,
				isLabelVisible: this.isLabelVisible,
				isLoadingMultipleActions: this.isLoadingMultipleActions,
				isQuickSearch: this.isQuickSearch,
				isSortingMultiColumn: this.isSortingMultiColumn,
				label: this.label,
				labelClass: this.labelClass,
				labelTag: this.labelTag,
				modelQuickSearch: this.modelQuickSearch,
				modelSort: this.modelSortLocal,
				modelView: this.modelView,
				multipleActions: this.multipleActions,
				selectedRows: this.selectedRows,
				showCount: this.showCount,
				tableActions: this.tableActions,
				tableActionsIndexFirstDropdownAction: this.tableActionsIndexFirstDropdownAction,
				tableActionsIndexFirstDropdownActionMobile: this.tableActionsIndexFirstDropdownActionMobile,
				useAdditionalSorting: this.useAdditionalSortingLocal,
				useViewSlot: this.useViewSlot,
				viewCurrent: this.viewCurrent,
				views: this.views,
				onUpdateViewCurrent: this.updateViewCurrent,
				onUpdateModelQuickSearch: this.updateModelQuickSearch,
				onToggleMultipleActionsActive: this.toggleMultipleActionsActive,
				onToggleBtnAllRows: this.toggleBtnAllRows
			}, this.$slots),
			this.$slots.topPanelAppend ? this.$slots.topPanelAppend() : "",
			this.usePaginationLocal && this.usePaginationTop && this.hasRows ? v(a, {
				class: "a_table__pagination_top",
				disabled: this.pagination.disabled,
				texts: this.usePaginationTop && this.usePaginationBottom ? { pagesNavigation: "_A_TABLE_PAGINATION_TOP_" } : void 0,
				limit: this.limit,
				limitsPerPage: this.pagination.limitsPerPage,
				modes: this.paginationModes,
				maxPages: this.pagination.maxPages,
				offset: this.offset,
				rowsLength: this.rowsLocalLength,
				totalCount: this.countAllRowsLocal,
				"onUpdate:limit": this.changeLimit,
				"onUpdate:offset": this.changeOffset
			}) : "",
			this.isViewTableVisible && v("div", {
				ref: "tableRef",
				"aria-labelledby": this.isLabelVisible ? this.tableLabelId : void 0,
				class: ["a_table", {
					a_table_simple: this.isSimpleTable,
					a_table_bordered: this.borderType === "bordered",
					a_table_inner_bordered: this.borderType === "innerBordered",
					a_table_striped: this.isStriped
				}],
				...this.tableRoleAttributes
			}, [this.isSimpleTable ? v(s, {
				areAllRowsSelected: this.areAllRowsSelected,
				areAllVisibleRowsSelected: this.areAllVisibleRowsSelected,
				areSomeRowsSelected: this.areSomeRowsSelected,
				disabledOptions: this.disabledOptions,
				disabledSort: this.disabledSort,
				hasMultipleActions: this.hasMultipleActions,
				isRowActionsStickyLocal: this.isRowActionsStickyLocal,
				isSortingMultiColumn: this.isSortingMultiColumn,
				modelSort: this.modelSortLocal,
				rowsLocalLength: this.rowsLocalLength,
				showFirstSortingSequenceNumber: this.showFirstSortingSequenceNumber,
				sortingSequenceNumberClass: this.sortingSequenceNumberClass,
				onSetSelectedRowsIndexes: this.setSelectedRowsIndexes,
				columnsForRender: this.renderedGroupedColumns
			}) : v(c, {
				areAllRowsSelected: this.areAllRowsSelected,
				areAllVisibleRowsSelected: this.areAllVisibleRowsSelected,
				areSomeRowsSelected: this.areSomeRowsSelected,
				disabledOptions: this.disabledOptions,
				disabledSort: this.disabledSort,
				hasMultipleActions: this.hasMultipleActions,
				isRowActionsStickyLocal: this.isRowActionsStickyLocal,
				isSortingMultiColumn: this.isSortingMultiColumn,
				modelSort: this.modelSortLocal,
				rowsLocalLength: this.rowsLocalLength,
				showFirstSortingSequenceNumber: this.showFirstSortingSequenceNumber,
				sortingSequenceNumberClass: this.sortingSequenceNumberClass,
				onSetSelectedRowsIndexes: this.setSelectedRowsIndexes
			}, this.$slots), v("div", { class: "a_table__loading" }, [v(r, {
				isLoading: this.isLoadingTable,
				skeleton: n(this.skeleton, {
					title: !1,
					rows: 1,
					rowHeight: 160
				})
			}, () => [
				v("div", {
					class: "a_table__body",
					role: this.tableChildRole
				}, { default: () => this.rowsLocal.map((e, t) => {
					let n = o({
						row: e,
						rowIndex: t,
						keyId: this.keyId
					});
					return v(d, {
						key: n,
						allVisibleMobileColumns: this.allVisibleMobileColumns,
						areAllRowsSelected: this.areAllRowsSelected,
						columnActionsBtnGroupMaxWidthStyle: this.columnActionsBtnGroupMaxWidthStyle,
						columnActionsView: this.columnActionsView,
						countVisibleMobileColumns: this.countVisibleMobileColumns,
						disabledPreview: this.disabledPreview,
						disabledPreviewRowCallback: this.disabledPreviewRowCallback,
						disabledRowActions: this.disabledRowActions,
						isFooter: !1,
						isPreviewDownOpen: this.previewDownRowIds[n],
						isRowActionsStickyLocal: this.isRowActionsStickyLocal,
						isTree: this.isTree,
						isTreeCollapsible: this.isTreeCollapsible,
						isTreeOpened: this.isTreeOpened,
						keyChildren: this.keyChildren,
						keyId: this.keyId,
						level: 1,
						row: e,
						rowActionsClass: this.rowActionsClass,
						rowClass: this.rowClass,
						rowIndex: t,
						rowIndexPath: `${t}`,
						rowsLength: this.rowsLocal.length,
						selectedRowsIndexes: this.selectedRowsIndexes,
						onSetSelectedRowsIndexes: this.setSelectedRowsIndexes
					}, {
						get: (e) => [v(i, {
							data: e.row,
							keyLabel: e.column.keyLabel,
							filter: e.column.filter,
							filterParameters: e.column.filterParameters,
							defaultValue: e.column.defaultValue,
							tag: e.column.filterTag || "div"
						})],
						...this.$slots
					});
				}) }),
				this.isViewTableVisible && !this.hasRows && v(e, {
					class: "a_table__empty_text",
					text: this.emptyText
				}),
				this.hasRowsFooter && v("div", {
					class: "a_table__footer",
					role: this.tableChildRole
				}, this.rowsFooter.map((e, t) => {
					let n = o({
						row: e,
						rowIndex: t,
						keyId: this.keyId
					});
					return v(d, {
						key: n,
						allVisibleMobileColumns: this.allVisibleMobileColumns,
						areAllRowsSelected: this.areAllRowsSelected,
						columnActionsBtnGroupMaxWidthStyle: this.columnActionsBtnGroupMaxWidthStyle,
						columnActionsView: this.columnActionsView,
						countVisibleMobileColumns: this.countVisibleMobileColumns,
						disabledPreview: this.disabledPreview,
						disabledPreviewRowCallback: this.disabledPreviewRowCallback,
						disabledRowActions: this.disabledRowActions,
						isFooter: !0,
						isRowActionsStickyLocal: this.isRowActionsStickyLocal,
						isTree: this.isTree,
						isTreeCollapsible: this.isTreeCollapsible,
						isTreeOpened: this.isTreeOpened,
						keyChildren: this.keyChildren,
						keyId: this.keyId,
						level: 1,
						row: e,
						rowActionsClass: this.rowActionsClass,
						rowClass: this.rowClass,
						rowIndex: t,
						rowIndexPath: `${t}`,
						rowsLength: this.rowsFooter.length,
						selectedRowsIndexes: this.selectedRowsIndexes,
						onSetSelectedRowsIndexes: this.setSelectedRowsIndexes
					}, {
						get: (e) => [v(i, {
							data: e.row,
							keyLabel: e.column.footerPath,
							filter: e.column.footerFilter,
							filterParameters: e.column.footerFilterParameters,
							defaultValue: e.column.footerDefaultValue
						})],
						...this.$slots
					});
				}))
			])])]),
			!this.isViewTableVisible && this.viewCurrent && this.$slots[this.viewCurrent.type] && this.$slots[this.viewCurrent.type]({
				isLoading: this.isLoadingTable,
				rows: this.rowsLocalAll
			}),
			this.usePaginationLocal && this.usePaginationBottom && this.hasRows ? v(a, {
				class: "a_table__pagination_bottom",
				disabled: this.pagination.disabled,
				texts: this.usePaginationTop && this.usePaginationBottom ? { pagesNavigation: "_A_TABLE_PAGINATION_BOTTOM_" } : void 0,
				limit: this.limit,
				limitsPerPage: this.pagination.limitsPerPage,
				maxPages: this.pagination.maxPages,
				modes: this.paginationModes,
				offset: this.offset,
				rowsLength: this.rowsLocalLength,
				totalCount: this.countAllRowsLocal,
				"onUpdate:limit": this.changeLimit,
				"onUpdate:offset": this.changeOffset
			}) : "",
			this.isPreviewRightOpen ? v(l, {
				countAllRows: this.countAllRowsLocal,
				isMobile: this.isMobile,
				isLoadingTable: this.isLoadingTable,
				limitPagination: this.limit,
				offsetPagination: this.offset,
				previewStyles: this.previewStyles,
				rowIndex: this.previewRightRowIndex,
				rows: this.rowsLocalAll,
				disabledPreviewRowCallback: this.disabledPreviewRowCallback,
				skeleton: this.skeleton,
				usePagination: !!this.usePaginationLocal,
				onClosePreview: this.closePreview,
				onMousedownResizePreviewRight: this.mousedownResizePreviewRight,
				onMousemoveResizePreviewRight: this.mousemoveResizePreviewRight,
				onMouseupResizePreviewRight: this.mouseupResizePreviewRight,
				onTogglePreview: this.onTogglePreview,
				onTogglePreviewResize: this.togglePreviewResize,
				"onUpdate:offset": this.changeOffset
			}, this.$slots) : ""
		])]);
	}
};
//#endregion
export { C as default };
