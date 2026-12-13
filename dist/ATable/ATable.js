import e from "../ATranslation/ATranslation.js";
import { getPropDefault as t } from "../plugins/AComponentsPlugin.js";
import { mergeSkeleton as n } from "../ASkeleton/utils/renderSkeleton.js";
import r from "../ALoading/ALoading.js";
import { getVirtualProps as i } from "../compositionAPI/VirtualListAPI.js";
import a from "../AGet/AGet.js";
import o from "../APagination/APagination.js";
import { getRowIdOrIndex as s } from "./utils/utils.js";
import c from "./ATableGroupedHeader/ATableGroupedHeader.js";
import l from "./ATableHeader/ATableHeader.js";
import u from "./ATablePreviewRight/ATablePreviewRight.js";
import d from "./ATableTopPanel/ATableTopPanel.js";
import f from "./ATableTr/ATableTr.js";
import ee from "./compositionAPI/ColumnActionAPI.js";
import te from "./compositionAPI/ColumnsAPI.js";
import ne from "./compositionAPI/ColumnsGroupedAPI.js";
import re from "./compositionAPI/ColumnsOrderingAPI.js";
import p from "./compositionAPI/CountAPI.js";
import m from "./compositionAPI/FocusTableAPI.js";
import h from "./compositionAPI/InitAPI.js";
import g from "./compositionAPI/LimitOffsetAPI.js";
import _ from "./compositionAPI/MobileColumnsAPI.js";
import ie from "./compositionAPI/MultipleActionAPI.js";
import ae from "./compositionAPI/PreviewAPI.js";
import oe from "./compositionAPI/RowsAPI.js";
import se from "./compositionAPI/ScrollControlAPI.js";
import ce from "./compositionAPI/SimpleTableAPI.js";
import le from "./compositionAPI/SortAPI.js";
import ue from "./compositionAPI/SortChangeAPI.js";
import de from "./compositionAPI/StickyAPI.js";
import fe from "./compositionAPI/TableAttributesAPI.js";
import v from "./compositionAPI/TableColumnsVisibleFunctionAPI.js";
import pe from "./compositionAPI/TextsAPI.js";
import me from "./compositionAPI/VariablesAPI.js";
import he from "./compositionAPI/ViewsAPI.js";
import ge from "./compositionAPI/VirtualAPI.js";
import _e from "./compositionAPI/WidthAPI.js";
import { PaginationModesAPI as ve } from "./compositionAPI/PaginationModesAPI.js";
import { computed as y, h as b, provide as x, watch as S } from "vue";
import { isInteger as C, uniqueId as w } from "lodash-es";
//#region src/ATable/ATable.js
var T = {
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
			default: () => w("a_table")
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
		...i({ componentName: "ATable" }),
		virtualHeight: {
			type: [Number, String],
			required: !1,
			default: () => t({
				componentName: "ATable",
				propName: "virtualHeight"
			})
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
			validator: (e) => C(e) && e >= 0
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
			columnActionsOnePlusDropdownOptions: y(() => this.columnActionsOnePlusDropdownOptions),
			columns: y(() => this.columns),
			columnsDefaultValue: y(() => this.columnsDefaultValue),
			isLoadingOptions: y(() => this.isLoadingOptions),
			isLoadingTable: y(() => this.isLoadingTable),
			keyId: y(() => this.keyId),
			rowActions: y(() => this.rowActions),
			tableId: y(() => this.id),
			valuesForColumnDefault: y(() => this.valuesForColumnDefault),
			useRem: y(() => this.useRem)
		};
	},
	setup(e, t) {
		let { columnActionsWidthDefaultsRemLocal: n, columnActionsWidthMinRemLocal: r, columnActionsWidthRemLocal: i, columnWidthDefaultRemLocal: a, previewBoxWidthRemLocal: o } = _e(e), { initModelIsTableWithoutScroll: s, isActionColumnVisibleLocal: c, isActionIconVisibleLocal: l, isColumnsDndLocal: u, isMobile: d, modelIsTableWithoutScroll: f, modelIsTableWithoutScrollComputed: y } = ce(e), { columnsScrollInvisible: b, currentMultipleActions: C, indexFirstScrollInvisibleColumn: w, isMultipleActionsActive: T, modelColumnsVisibleLocal: E, tableGrandparentRef: D, tableRef: O } = me(e), { scrollToTable: k, setFocusToTable: A } = m({ tableRef: O }), { hasViews: j, initViewCurrent: M, isViewTableVisible: N, updateViewCurrent: P, viewCurrent: F } = he(e, t, { closePreviewAll: Q }), { dataSorted: ye, initModelSort: be, modelSortLocal: I, useAdditionalSortingLocal: xe } = le(e, { viewCurrent: F }), { columnsOrderedFromSimpleTable: Se, renderedGroupedColumns: Ce } = ne(e, {
			modelSort: I,
			slots: t.slots
		}), { columnIdsGroupByLocked: we, columnsFilteredForRender: L, columnsFilteredForRenderIndexesMapping: Te, columnsOrdered: R, countNotHiddenColumns: Ee } = te(e, {
			columnsScrollInvisible: b,
			indexFirstScrollInvisibleColumn: w,
			modelColumnsVisibleLocal: E,
			modelIsTableWithoutScrollComputed: y,
			columnsOrderedFromSimpleTable: Se
		}), { changeLimit: De, changeOffset: Oe, initLocalVars: ke, limit: z, offset: B, usePaginationBottom: Ae, usePaginationLocal: V, usePaginationTop: je } = g(e, t, {
			closePreviewAll: Q,
			scrollToTable: k,
			setFocusToTable: A,
			viewCurrent: F
		}), { addRow: Me, dataFiltered: Ne, deleteRow: Pe, hasRows: Fe, rowsLocal: H, rowsLocalAll: U, rowsLocalLength: W, stopRenderRows: Ie, updateRow: Le } = oe(e, {
			currentMultipleActions: C,
			dataSorted: ye,
			isMultipleActionsActive: T,
			limit: z,
			offset: B,
			onDataChange: Rt,
			setEmptySelectedRowsIndexes: $,
			usePaginationLocal: V
		}), { getAriaRowindex: Re, isVirtualActive: ze, isVirtualTree: Be, onFocusinVirtual: Ve, onFocusoutVirtual: He, toggleTreeRow: G, virtualAriaRowcount: Ue, virtualBlockTop: We, virtualBodyRef: Ge, virtualRowSizeForced: Ke, virtualRows: qe, virtualStyleTable: Je, virtualTotalHeight: Ye } = ge(e, {
			isMobile: d,
			rowsLocalAll: U,
			tableRef: O
		}), { countAllRowsLocal: Xe, countAllRowsSelectable: Ze } = p(e, { data: Ne }), { columnActionsBtnGroupMaxWidthStyle: Qe, columnActionsWidthLocal: K, columnActionsWidthMinLocal: q, isColumnActionWide: $e } = ee(e, {
			columnActionsWidthDefaultsRemLocal: n,
			columnActionsWidthMinRemLocal: r,
			columnActionsWidthRemLocal: i,
			isMobile: d,
			rowsLocal: H
		}), { aTableRef: J, changeModelIsTableWithoutScroll: et, checkVisibleColumns: Y, columnsVisibleAdditionalSpaceForOneGrow: tt, onWatchMobileScrollControl: nt } = se(e, t, {
			columnActionsWidthLocal: K,
			columnActionsWidthMinLocal: q,
			columnsOrdered: R,
			columnsScrollInvisible: b,
			columnWidthDefaultRemLocal: a,
			indexFirstScrollInvisibleColumn: w,
			isMobile: d,
			isMultipleActionsActive: T,
			modelColumnsVisibleLocal: E,
			modelIsTableWithoutScroll: f,
			modelIsTableWithoutScrollComputed: y
		}), { changeColumnsOrdering: rt, checkColumnsOrdering: it } = re(e, t, {
			checkVisibleColumns: Y,
			columnIdsGroupByLocked: we,
			columnsFilteredForRenderIndexesMapping: Te
		}), { isRowActionsStickyLocal: at } = de(e, {
			isMobile: d,
			modelIsTableWithoutScrollComputed: y
		}), { areAllRowsSelected: ot, areAllVisibleRowsSelected: st, areSomeRowsSelected: ct, closeMultipleActionsActive: lt, hasMultipleActions: ut, selectedRows: dt, selectedRowsIndexes: ft, setEmptySelectedRowsIndexes: pt, setSelectedRowsIndexes: mt, toggleBtnAllRows: ht, toggleMultipleActionsActive: gt } = ie(e, t, {
			checkVisibleColumns: Y,
			currentMultipleActions: C,
			isMultipleActionsActive: T,
			rowsLocalAll: U,
			rowsLocalLength: W
		}), { changeModelColumnsVisible: _t } = v(e, t, {
			modelColumnsVisibleLocal: E,
			checkVisibleColumns: Y
		}), { closePreview: vt, closePreviewAll: yt, closePreviewOnDataChange: bt, hasPreview: xt, isPreviewDown: St, isPreviewRightOpen: Ct, onTogglePreview: X, mousedownResizePreviewRight: wt, mousemoveResizePreviewRight: Tt, mouseupResizePreviewRight: Et, previewDownRowIds: Dt, previewRightRowIndex: Z, previewRightRowIndexLast: Ot, togglePreviewResize: kt } = ae(e, t, {
			aTableRef: J,
			isMobile: d,
			previewBoxWidthRemLocal: o,
			rowsLocalAll: U,
			tableGrandparentRef: D
		}), { tableChildRole: At, tableLabelId: jt, tableRoleAttributes: Mt } = fe(e, {
			countNotHiddenColumns: Ee,
			isMobile: d
		}), { allVisibleMobileColumns: Nt } = _({
			columnsOrdered: R,
			isMobile: d,
			modelColumnsVisibleLocal: E
		}), { changeModelSort: Pt } = ue(e, t, {
			modelSortLocal: I,
			closePreviewAll: Q
		}), { paginationModes: Ft } = ve(e, { isMobile: d }), { initTable: It } = h(e, t, {
			checkColumnsOrdering: it,
			checkVisibleColumns: Y,
			modelColumnsVisibleLocal: E
		}), { emptyText: Lt } = pe(e);
		function Q() {
			yt();
		}
		function Rt({ oldRows: e, newRows: t }) {
			bt({
				oldRows: e,
				newRows: t
			});
		}
		function $() {
			pt();
		}
		return S(d, (e) => {
			nt(e), Q();
		}), S($e, (e, t) => {
			e !== t && Y();
		}), x("changeModelIsTableWithoutScroll", et), x("changeModelSort", Pt), x("columnsOrdered", R), x("columnsFilteredForRender", L), x("columnsScrollInvisible", b), x("columnWidthDefault", a), x("columnsVisibleAdditionalSpaceForOneGrow", tt), x("columnActionsWidthLocal", K), x("columnActionsWidthMinLocal", q), x("currentMultipleActions", C), x("hasPreview", xt), x("isPreviewDown", St), x("indexFirstScrollInvisibleColumn", w), x("isActionColumnVisible", c), x("isActionIconVisible", l), x("isColumnsDnd", u), x("isMobile", d), x("isMultipleActionsActive", T), x("modelIsTableWithoutScroll", y), x("onTogglePreview", X), x("previewRightRowIndex", Z), x("previewRightRowIndexLast", Ot), x("rowsLocalAll", U), x("modelColumnsVisibleLocal", E), x("changeColumnsOrdering", rt), ke(), s(), M(), It(), be(), {
			addRow: Me,
			allVisibleMobileColumns: Nt,
			areAllRowsSelected: ot,
			areAllVisibleRowsSelected: st,
			areSomeRowsSelected: ct,
			aTableRef: J,
			changeLimit: De,
			changeModelColumnsVisible: _t,
			changeOffset: Oe,
			checkVisibleColumns: Y,
			closeMultipleActionsActive: lt,
			closePreview: vt,
			closePreviewAll: Q,
			columnActionsBtnGroupMaxWidthStyle: Qe,
			columnsFilteredForRender: L,
			columnsOrdered: R,
			countAllRowsLocal: Xe,
			countAllRowsSelectable: Ze,
			deleteRow: Pe,
			emptyText: Lt,
			hasMultipleActions: ut,
			hasRows: Fe,
			hasViews: j,
			isMobile: d,
			isMultipleActionsActive: T,
			isPreviewRightOpen: Ct,
			isRowActionsStickyLocal: at,
			isViewTableVisible: N,
			limit: z,
			modelColumnsVisibleLocal: E,
			modelIsTableWithoutScrollComputed: y,
			modelSortLocal: I,
			mousedownResizePreviewRight: wt,
			mousemoveResizePreviewRight: Tt,
			mouseupResizePreviewRight: Et,
			offset: B,
			onTogglePreview: X,
			paginationModes: Ft,
			previewDownRowIds: Dt,
			previewRightRowIndex: Z,
			renderedGroupedColumns: Ce,
			rowsLocal: H,
			rowsLocalAll: U,
			rowsLocalLength: W,
			selectedRows: dt,
			selectedRowsIndexes: ft,
			setEmptySelectedRowsIndexes: $,
			setSelectedRowsIndexes: mt,
			stopRenderRows: Ie,
			getAriaRowindex: Re,
			isVirtualActive: ze,
			isVirtualTree: Be,
			onFocusinVirtual: Ve,
			onFocusoutVirtual: He,
			toggleTreeRow: G,
			virtualAriaRowcount: Ue,
			virtualBlockTop: We,
			virtualBodyRef: Ge,
			virtualRowSizeForced: Ke,
			virtualRows: qe,
			virtualStyleTable: Je,
			virtualTotalHeight: Ye,
			tableChildRole: At,
			tableGrandparentRef: D,
			tableLabelId: jt,
			tableRef: O,
			tableRoleAttributes: Mt,
			toggleBtnAllRows: ht,
			toggleMultipleActionsActive: gt,
			togglePreviewResize: kt,
			updateRow: Le,
			updateViewCurrent: P,
			useAdditionalSortingLocal: xe,
			usePaginationBottom: Ae,
			usePaginationLocal: V,
			usePaginationTop: je,
			viewCurrent: F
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
		let t = ({ row: e, rowIndex: t, flatIndex: n, rowIndexPath: r, level: i, rowsLength: o, isOpen: c, pinnedStyle: l }) => {
			let u = s({
				row: e,
				rowIndex: t,
				keyId: this.keyId
			}), d = this.isVirtualActive && this.isVirtualTree;
			return b(f, {
				key: d ? `${r}_${u}` : u,
				allVisibleMobileColumns: this.allVisibleMobileColumns,
				areAllRowsSelected: this.areAllRowsSelected,
				columnActionsBtnGroupMaxWidthStyle: this.columnActionsBtnGroupMaxWidthStyle,
				columnActionsView: this.columnActionsView,
				countVisibleMobileColumns: this.countVisibleMobileColumns,
				disabledPreview: this.disabledPreview,
				disabledPreviewRowCallback: this.disabledPreviewRowCallback,
				disabledRowActions: this.disabledRowActions,
				isFooter: !1,
				isPreviewDownOpen: (!d || i === 1) && this.previewDownRowIds[u],
				isRowActionsStickyLocal: this.isRowActionsStickyLocal,
				isTree: this.isTree,
				isTreeCollapsible: this.isTreeCollapsible,
				isTreeOpened: this.isTreeOpened,
				keyChildren: this.keyChildren,
				keyId: this.keyId,
				level: d ? i : 1,
				row: e,
				rowActionsClass: this.rowActionsClass,
				rowClass: this.rowClass,
				rowIndex: t,
				rowIndexPath: d ? r : `${t}`,
				rowsLength: d ? o : this.rowsLocal.length,
				virtualAriaRowindex: this.isVirtualActive ? this.getAriaRowindex({ flatIndex: n }) : void 0,
				virtualTreeOpen: d ? c : void 0,
				virtualStyle: l,
				onToggleVirtualTree: d ? () => this.toggleTreeRow({ rowIndexPath: r }) : void 0,
				isVirtualRow: this.isVirtualActive,
				virtualItemSize: this.isVirtualActive ? this.virtualRowSizeForced : void 0,
				selectedRowsIndexes: this.selectedRowsIndexes,
				onSetSelectedRowsIndexes: this.setSelectedRowsIndexes
			}, {
				get: (e) => [b(a, {
					data: e.row,
					keyLabel: e.column.keyLabel,
					filter: e.column.filter,
					filterParameters: e.column.filterParameters,
					defaultValue: e.column.defaultValue,
					tag: e.column.filterTag || "div"
				})],
				...this.$slots
			});
		}, i = this.isVirtualActive ? [b("div", {
			class: "a_table__virtual_window",
			role: "presentation",
			style: { top: `${this.virtualBlockTop}px` }
		}, this.virtualRows.map(t))] : { default: () => this.rowsLocal.map((e, n) => t({
			row: e,
			rowIndex: n
		})) };
		return b("div", {
			ref: "tableGrandparentRef",
			class: ["a_table__grandparent", {
				a_table_mobile: this.isMobile,
				a_table__grandparent_without_scroll: !this.hasScrollClass
			}]
		}, [this.$slots.tablePrepend && this.$slots.tablePrepend({ id: this.id }), b("div", {
			ref: "aTableRef",
			class: ["a_table__parent", { a_table__parent_scrollable: this.hasScrollClass && !this.modelIsTableWithoutScrollComputed }]
		}, [
			b(d, {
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
			this.usePaginationLocal && this.usePaginationTop && this.hasRows ? b(o, {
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
			this.isViewTableVisible && b("div", {
				ref: "tableRef",
				"aria-labelledby": this.isLabelVisible ? this.tableLabelId : void 0,
				class: ["a_table", {
					a_table_simple: this.isSimpleTable,
					a_table_bordered: this.borderType === "bordered",
					a_table_inner_bordered: this.borderType === "innerBordered",
					a_table_striped: this.isStriped,
					a_table_virtual: this.isVirtualActive && !!this.virtualHeight
				}],
				style: this.virtualStyleTable,
				"aria-rowcount": this.virtualAriaRowcount,
				...this.tableRoleAttributes
			}, [this.isSimpleTable ? b(c, {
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
			}) : b(l, {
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
			}, this.$slots), b("div", { class: "a_table__loading" }, [b(r, {
				isLoading: this.isLoadingTable,
				skeleton: n(this.skeleton, {
					title: !1,
					rows: 1,
					rowHeight: 160
				})
			}, () => [
				b("div", {
					ref: "virtualBodyRef",
					class: ["a_table__body", { a_table__body_virtual: this.isVirtualActive }],
					role: this.tableChildRole,
					style: this.isVirtualActive ? { height: `${this.virtualTotalHeight}px` } : void 0,
					onFocusin: this.onFocusinVirtual,
					onFocusout: this.onFocusoutVirtual
				}, i),
				this.isViewTableVisible && !this.hasRows && b(e, {
					class: "a_table__empty_text",
					text: this.emptyText
				}),
				this.hasRowsFooter && b("div", {
					class: "a_table__footer",
					role: this.tableChildRole
				}, this.rowsFooter.map((e, t) => {
					let n = s({
						row: e,
						rowIndex: t,
						keyId: this.keyId
					});
					return b(f, {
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
						get: (e) => [b(a, {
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
			this.usePaginationLocal && this.usePaginationBottom && this.hasRows ? b(o, {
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
			this.isPreviewRightOpen ? b(u, {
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
export { T as default };
