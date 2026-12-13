import e from "../../AElement/AElement.js";
import t from "../../ui/AOneCheckbox/AOneCheckbox.js";
import n from "../../AGet/AGet.js";
import r from "../ATablePreviewDown/ATablePreviewDown.js";
import i from "../ATableTd/ATableTd.js";
import a from "../ATableTdAction/ATableTdAction.js";
import o from "./compositionAPI/AttributesAPI.js";
import s from "./compositionAPI/CheckboxAPI.js";
import c from "./compositionAPI/ChildrenAPI.js";
import l from "./compositionAPI/ChildrenToggleAPI.js";
import u from "./compositionAPI/MobileAPI.js";
import d from "./compositionAPI/PreviewAPI.js";
import { h as f, resolveComponent as p } from "vue";
import { forEach as m } from "lodash-es";
//#region src/ATable/ATableTr/ATableTr.js
var h = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-caret-right-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z\"/>\n</svg>", g = {
	name: "ATableTr",
	props: {
		allVisibleMobileColumns: {
			type: Array,
			required: !0
		},
		areAllRowsSelected: {
			type: Boolean,
			required: !0
		},
		columnActionsBtnGroupMaxWidthStyle: {
			type: String,
			required: !1,
			default: void 0
		},
		columnActionsView: {
			type: String,
			required: !0
		},
		countVisibleMobileColumns: {
			type: Number,
			required: !0
		},
		virtualAriaRowindex: {
			type: Number,
			required: !1,
			default: void 0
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
		isFooter: {
			type: Boolean,
			required: !1
		},
		isOneOfParentsClose: {
			type: Boolean,
			required: !1
		},
		isPreviewDownOpen: {
			type: Boolean,
			required: !1
		},
		isRowActionsStickyLocal: {
			type: Boolean,
			required: !0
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
		keyChildren: {
			type: String,
			required: !1,
			default: void 0
		},
		keyId: {
			type: String,
			required: !1,
			default: "id"
		},
		level: {
			type: Number,
			required: !0
		},
		row: {
			type: Object,
			required: !0
		},
		rowActionsClass: {
			type: [String, Object],
			required: !1,
			default: void 0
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
		rowIndex: {
			type: Number,
			required: !0
		},
		rowIndexPath: {
			type: String,
			required: !1,
			default: void 0
		},
		isVirtualRow: {
			type: Boolean,
			required: !1
		},
		virtualItemSize: {
			type: Number,
			required: !1,
			default: void 0
		},
		virtualStyle: {
			type: Object,
			required: !1,
			default: void 0
		},
		virtualTreeOpen: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		rowsLength: {
			type: Number,
			required: !0
		},
		selectedRowsIndexes: {
			type: Object,
			required: !0
		}
	},
	emits: ["setSelectedRowsIndexes", "toggleVirtualTree"],
	setup(e, t) {
		let { ariaTreeAttributes: n, children: r, hasChildren: i, levelForChildren: a, rowClassLevelChildren: f } = c(e), { ariaExpanded: p, initIsChildrenOpen: m, isOneOfParentsCloseForChildren: h, rowClassChildren: g, toggleChildren: _ } = l(e, t, { hasChildren: i }), { hasPreviewLocal: v, previewAttributes: y, rowClassPreview: b } = d(e, { hasChildren: i }), { disabledPreviewRow: x, eventsLocal: S, roleLocal: C, rowClassComputed: w, rowHtmlId: T } = o(e, {
			hasChildren: i,
			hasPreviewLocal: v,
			rowClassChildren: g,
			rowClassLevelChildren: f,
			rowClassPreview: b,
			toggleChildren: _
		}), { countInvisibleMobileColumns: E, isAllColumnsVisibleMobile: D, isBtnToggleAllColumnsVisible: O, textBtnToggleAllColumns: k, toggleAllColumnsVisibleMobile: A } = u(e), { isCheckboxDisabled: j, isCheckboxVisible: M, isRowSelected: N, labelCheckbox: P, toggleCheckbox: F } = s(e, t);
		return m(), {
			ariaExpanded: p,
			ariaTreeAttributes: n,
			children: r,
			countInvisibleMobileColumns: E,
			disabledPreviewRow: x,
			eventsLocal: S,
			hasChildren: i,
			isAllColumnsVisibleMobile: D,
			isBtnToggleAllColumnsVisible: O,
			isCheckboxDisabled: j,
			isCheckboxVisible: M,
			isOneOfParentsCloseForChildren: h,
			isRowSelected: N,
			labelCheckbox: P,
			levelForChildren: a,
			previewAttributes: y,
			roleLocal: C,
			rowClassComputed: w,
			rowHtmlId: T,
			textBtnToggleAllColumns: k,
			toggleAllColumnsVisibleMobile: A,
			toggleCheckbox: F,
			toggleChildren: _
		};
	},
	inject: [
		"columnsFilteredForRender",
		"isActionColumnVisible",
		"isMultipleActionsActive",
		"isMobile"
	],
	render() {
		let o = this.rowIndexPath || `${this.rowIndex}`, s = [];
		this.isMobile && !this.isAllColumnsVisibleMobile ? m(this.allVisibleMobileColumns, (e, t) => {
			if (t + 1 > this.countVisibleMobileColumns) return !1;
			s.push(f(i, {
				key: e.id,
				column: e,
				columnIndex: t,
				disabledPreview: this.disabledPreviewRow,
				level: this.level,
				row: this.row,
				rowIndex: this.rowIndex,
				isFooter: this.isFooter
			}, this.$slots));
		}) : s = this.columnsFilteredForRender.map((e, t) => f(i, {
			key: e.id,
			column: e,
			columnIndex: t,
			disabledPreview: this.disabledPreviewRow,
			level: this.level,
			row: this.row,
			rowIndex: this.rowIndex,
			isFooter: this.isFooter,
			showIconChildren: !!(this.isTreeCollapsible && this.hasChildren && t === 0)
		}, this.$slots));
		let c = this.isActionColumnVisible && f(a, {
			columnActionsBtnGroupMaxWidthStyle: this.columnActionsBtnGroupMaxWidthStyle,
			columnActionsView: this.columnActionsView,
			disabledRowActions: this.disabledRowActions,
			row: this.row,
			rowIndex: this.rowIndex,
			rowIndexPath: o,
			isFooter: this.isFooter,
			rowActionsClass: this.rowActionsClass,
			isRowActionsStickyLocal: this.isRowActionsStickyLocal
		}, this.$slots), l = this.isMobile ? f("div", { class: "a_table_mobile__dl__wrapper" }, [
			this.$slots.rowMobilePrepend ? this.$slots.rowMobilePrepend({
				row: this.row,
				rowIndex: this.rowIndex,
				isFooter: this.isFooter
			}) : "",
			this.isTreeCollapsible && this.hasChildren ? f(e, {
				"aria-hidden": !0,
				class: "a_table__row_level__icon",
				classDefault: "",
				iconLeft: h,
				type: "text"
			}) : "",
			f("dl", { class: "a_table_mobile__dl" }, s),
			this.$slots.rowMobileAppend ? this.$slots.rowMobileAppend({
				row: this.row,
				rowIndex: this.rowIndex,
				isFooter: this.isFooter
			}) : ""
		]) : s;
		return [
			f("div", {
				id: this.rowHtmlId,
				role: this.roleLocal,
				class: [this.rowClassComputed, {
					a_table__row_selected: this.isMultipleActionsActive && this.isRowSelected && !this.isFooter,
					a_table__row_preview_open: this.isPreviewDownOpen
				}],
				"aria-expanded": this.ariaExpanded,
				"aria-rowindex": this.virtualAriaRowindex,
				"data-virtual-row": this.isVirtualRow ? "" : void 0,
				style: this.virtualItemSize ? {
					height: `${this.virtualItemSize}px`,
					boxSizing: "border-box",
					overflow: "hidden",
					...this.virtualStyle
				} : this.virtualStyle,
				...this.previewAttributes,
				...this.ariaTreeAttributes,
				...this.eventsLocal
			}, [
				this.isMultipleActionsActive && f("div", {
					class: "a_table__td a_table__cell a_table__cell_checkbox",
					style: "width: 50px; min-width: 50px; max-width: 50px;"
				}, [this.isCheckboxVisible && f(t, {
					isWidthAuto: !0,
					modelValue: this.isRowSelected,
					disabled: this.isCheckboxDisabled,
					label: this.labelCheckbox,
					labelClass: "a_sr_only",
					isLabelTitle: !0,
					"onUpdate:modelValue": this.toggleCheckbox
				})]),
				l,
				this.isMobile ? f("div", { class: "a_table_mobile__actions_parent" }, [this.isBtnToggleAllColumnsVisible && f(e, {
					class: "a_btn a_btn_link a_table_mobile__columns_btn_toggle",
					extra: { count: this.countInvisibleMobileColumns },
					text: this.textBtnToggleAllColumns,
					type: "button",
					onClick: this.toggleAllColumnsVisibleMobile
				}), c]) : c
			]),
			this.isPreviewDownOpen && f(r, {
				row: this.row,
				rowIndex: this.rowIndex
			}, { preview: (e) => this.$slots.preview ? this.$slots.preview(e) : void 0 }),
			this.hasChildren && this.virtualTreeOpen === void 0 ? this.children.map((e, t) => f(p("ATableTr"), {
				key: e[this.keyId] || t,
				allVisibleMobileColumns: this.allVisibleMobileColumns,
				areAllRowsSelected: this.areAllRowsSelected,
				columnActionsBtnGroupMaxWidthStyle: this.columnActionsBtnGroupMaxWidthStyle,
				columnActionsView: this.columnActionsView,
				countVisibleMobileColumns: this.countVisibleMobileColumns,
				disabledPreview: this.disabledPreviewRow,
				disabledRowActions: this.disabledRowActions,
				isFooter: this.isFooter,
				isOneOfParentsClose: this.isOneOfParentsCloseForChildren,
				isPreviewDownOpen: !1,
				isRowActionsStickyLocal: this.isRowActionsStickyLocal,
				isTree: this.isTree,
				isTreeCollapsible: this.isTreeCollapsible,
				isTreeOpened: this.isTreeOpened,
				keyChildren: this.keyChildren,
				keyId: this.keyId,
				level: this.levelForChildren,
				row: e,
				rowActionsClass: this.rowActionsClass,
				rowClass: this.rowClass,
				rowIndex: t,
				rowIndexPath: `${o}_${t}`,
				rowsLength: this.children.length,
				selectedRowsIndexes: this.selectedRowsIndexes
			}, {
				get: (e) => [f(n, {
					data: e.row,
					keyLabel: e.column.keyLabel,
					filter: e.column.filter,
					filterParameters: e.column.filterParameters,
					defaultValue: e.column.defaultValue,
					tag: e.column.filterTag || "div"
				})],
				...this.$slots
			})) : ""
		];
	}
};
//#endregion
export { g as default };
