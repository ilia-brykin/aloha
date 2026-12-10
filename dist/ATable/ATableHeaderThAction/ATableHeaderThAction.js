import e from "../../ADropdown/ADropdown.js";
import t from "../../AIcon/AIcon.js";
import n from "../../ui/AInput/AInput.js";
import r from "../../ui/ASwitch/ASwitch.js";
import i from "../../ATranslation/ATranslation.js";
import a from "./ATableHeaderThActionItem/ATableHeaderThActionItem.js";
import { getModelColumnsVisibleDefault as o } from "../utils/utils.js";
import s from "../compositionAPI/ColumnSearchAPI.js";
import c from "../compositionAPI/DragAndDropParentAPI.js";
import l from "./compositionAPI/StylesThTdAction.js";
import "../../AIcon/Icons/Close.js";
import { h as u } from "vue";
import { forEach as d } from "lodash-es";
// src/ATable/ATableHeaderThAction/ATableHeaderThAction.js
var f = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-arrow-counterclockwise\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M8 3a5 5 0 1 1-4.546 2.914.5.5 0 0 0-.908-.417A6 6 0 1 0 8 2z\"/>\n  <path d=\"M8 4.466V.534a.25.25 0 0 0-.41-.192L5.23 2.308a.25.25 0 0 0 0 .384l2.36 1.966A.25.25 0 0 0 8 4.466\"/>\n</svg>", p = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-check-lg\" viewBox=\"0 0 16 16\">\n  <path d=\"M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z\"/>\n</svg>", m = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-gear-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"M9.405 1.05c-.413-1.4-2.397-1.4-2.81 0l-.1.34a1.464 1.464 0 0 1-2.105.872l-.31-.17c-1.283-.698-2.686.705-1.987 1.987l.169.311c.446.82.023 1.841-.872 2.105l-.34.1c-1.4.413-1.4 2.397 0 2.81l.34.1a1.464 1.464 0 0 1 .872 2.105l-.17.31c-.698 1.283.705 2.686 1.987 1.987l.311-.169a1.464 1.464 0 0 1 2.105.872l.1.34c.413 1.4 2.397 1.4 2.81 0l.1-.34a1.464 1.464 0 0 1 2.105-.872l.31.17c1.283.698 2.686-.705 1.987-1.987l-.169-.311a1.464 1.464 0 0 1 .872-2.105l.34-.1c1.4-.413 1.4-2.397 0-2.81l-.34-.1a1.464 1.464 0 0 1-.872-2.105l.17-.31c.698-1.283-.705-2.686-1.987-1.987l-.311.169a1.464 1.464 0 0 1-2.105-.872zM8 10.93a2.929 2.929 0 1 1 0-5.86 2.929 2.929 0 0 1 0 5.858z\"/>\n</svg>", h = {
	name: "ATableHeaderThAction",
	inject: [
		"changeModelIsTableWithoutScroll",
		"columnActionsWidthLocal",
		"changeColumnsOrdering",
		"changeModelColumnsVisible",
		"columns",
		"columnsOrdered",
		"isActionIconVisible",
		"modelIsTableWithoutScroll",
		"useRem"
	],
	props: {
		disabledOptions: {
			type: Boolean,
			required: !1
		},
		isRowActionsStickyLocal: {
			type: Boolean,
			required: !0
		}
	},
	setup() {
		let { columnIndexDraggable: e, dragend: t, dragenter: n, dragleave: r, dragstart: i, drop: a, isDragstart: o, root: u } = c({
			classOver: "a_table__th__dropdown__li_over",
			classOverRight: "a_table__th__dropdown__li_over_right",
			classOverParent: "a_table__th__dropdown__li",
			inHeader: !1
		}), { searchColumnModel: d, updateSearchColumnModel: f } = s(), { stylesThTd: p } = l();
		return {
			columnIndexDraggable: e,
			dragend: t,
			dragenter: n,
			dragleave: r,
			dragstart: i,
			drop: a,
			isDragstart: o,
			root: u,
			searchColumnModel: d,
			stylesThTd: p,
			updateSearchColumnModel: f
		};
	},
	methods: {
		selectAllColumns() {
			let e = {};
			d(this.columnsOrdered, (t) => {
				e[t.id] = !0;
			}), this.changeModelColumnsVisible(e);
		},
		deselectAllColumns() {
			let e = {};
			d(this.columnsOrdered, (t) => {
				e[t.id] = !!t.locked;
			}), this.changeModelColumnsVisible(e);
		},
		resetColumns() {
			this.changeModelColumnsVisible(o(this.columnsOrdered)), this.changeColumnsOrdering({ reset: !0 });
		}
	},
	render() {
		return u("div", {
			class: ["a_table__th a_table__cell a_table__cell_action", { a_table__cell_action_sticky: this.isRowActionsStickyLocal }],
			role: "columnheader",
			...this.stylesThTd
		}, [u(i, {
			tag: "span",
			class: "a_sr_only",
			text: "_A_TABLE_ACTIONS_"
		}), this.isActionIconVisible && u(e, {
			buttonClass: "a_btn a_btn_secondary a_table__cell_action__btn",
			buttonTitle: "_A_TABLE_DROPDOWN_OPTIONS_TITLE_",
			buttonTextScreenReader: "_A_TABLE_DROPDOWN_OPTIONS_TITLE_",
			dropdownTag: "div",
			dropdownClass: "a_p_0",
			hasCaret: !1,
			isCloseByClickInside: !1,
			disabled: this.disabledOptions,
			placement: "left",
			menuWidth: 320,
			inBody: !0,
			useRem: this.useRem
		}, {
			button: () => u(t, { icon: m }),
			dropdown: () => [u("ul", {
				class: ["a_table__th__dropdown__ul", { a_table__th__dropdown__ul_dragstart: this.isDragstart }],
				ref: "root",
				onDrop: this.drop
			}, [
				u("li", null, [u("div", { class: "a_dropdown__item_text a_table__th__dropdown__search" }, [u(n, {
					label: "_A_TABLE_COLUMNS_SEARCH_",
					modelValue: this.searchColumnModel,
					isClearButton: !0,
					modelUndefined: "",
					"onUpdate:modelValue": this.updateSearchColumnModel
				})])]),
				u("li", {
					class: "a_dropdown__divider",
					"aria-hidden": !0
				}),
				u("li", null, [u("button", {
					type: "button",
					class: "a_dropdown__item",
					disabled: this.disabledOptions,
					onClick: this.selectAllColumns
				}, [u(t, {
					icon: p,
					class: "a_table__th__dropdown_item__icon"
				}), u(i, {
					tag: "span",
					text: "_A_TABLE_COLUMNS_SHOW_ALL_"
				})])]),
				u("li", null, [u("button", {
					type: "button",
					class: "a_dropdown__item",
					disabled: this.disabledOptions,
					onClick: this.deselectAllColumns
				}, [u(t, {
					icon: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" viewBox=\"0 0 16 16\" aria-hidden=\"true\">\n  <path d=\"M3.5 3.5l9 9M12.5 3.5l-9 9\"/>\n</svg>",
					class: "a_table__th__dropdown_item__icon"
				}), u(i, {
					tag: "span",
					text: "_A_TABLE_COLUMNS_HIDE_ALL_"
				})])]),
				u("li", null, [u("button", {
					type: "button",
					class: "a_dropdown__item",
					disabled: this.disabledOptions,
					onClick: this.resetColumns
				}, [u(t, {
					icon: f,
					class: "a_table__th__dropdown_item__icon"
				}), u(i, {
					tag: "span",
					text: "_A_TABLE_COLUMNS_RESET_"
				})])]),
				u("li", null, [u(r, {
					class: "a_dropdown__item_text a_text_nowrap",
					disabled: this.disabledOptions,
					modelValue: this.modelIsTableWithoutScroll,
					trueLabel: "_A_TABLE_COMPACT_VIEW_",
					falseLabel: "_A_TABLE_COMPACT_VIEW_",
					"onUpdate:modelValue": this.changeModelIsTableWithoutScroll
				})]),
				u("li", {
					class: "a_dropdown__divider",
					"aria-hidden": !0
				}),
				this.columnsOrdered.map((e, t) => u(a, {
					key: e.id,
					column: e,
					columnIndex: t,
					columnIndexDraggable: this.columnIndexDraggable,
					disabledOptions: this.disabledOptions,
					searchColumnModel: this.searchColumnModel,
					onDragstartParent: this.dragstart,
					onDragenterParent: this.dragenter,
					onDragleaveParent: this.dragleave,
					onDragendParent: this.dragend
				}))
			])]
		})]);
	}
};
export { h as default };
