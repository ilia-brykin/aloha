import e from "../../ATranslation/ATranslation.js";
import { getPropDefault as t } from "../../plugins/AComponentsPlugin.js";
import { mergeSkeleton as n } from "../../ASkeleton/utils/renderSkeleton.js";
import r from "../../AButton/AButton.js";
import i from "../../AIcon/Icons/Close.js";
import a from "../../ACloak/ACloak.js";
import o from "../../AModal/AModal.js";
import s from "../../AResizer/AResizer.js";
import { warnPreviewSlotMissing as c } from "../utils/utils.js";
import l from "./compositionAPI/ArrowsAPI.js";
import u from "./compositionAPI/IdAPI.js";
import d from "./compositionAPI/MouseEventsAPI.js";
import f from "../compositionAPI/PreviewRightRewAPI.js";
import p from "./compositionAPI/RowAPI.js";
import { h as m, onBeforeUnmount as h, onMounted as g, toRef as _ } from "vue";
//#region src/ATable/ATablePreviewRight/ATablePreviewRight.js
var v = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-arrow-left\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8\"/>\n</svg>", y = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-arrow-right\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8\"/>\n</svg>", b = {
	name: "ATablePreviewRight",
	props: {
		countAllRows: {
			type: Number,
			required: !0
		},
		disabledPreviewRowCallback: {
			type: Function,
			required: !1,
			default: () => {}
		},
		isLoadingTable: {
			type: Boolean,
			required: !1
		},
		isMobile: {
			type: Boolean,
			required: !1
		},
		limitPagination: {
			type: Number,
			required: !1,
			default: void 0
		},
		offsetPagination: {
			type: Number,
			required: !1,
			default: void 0
		},
		previewStyles: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		rowIndex: {
			type: Number,
			required: !0
		},
		rows: {
			type: Array,
			required: !0
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => t({
				componentName: "ATablePreviewRight",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		usePagination: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"closePreview",
		"mousedownResizePreviewRight",
		"mousemoveResizePreviewRight",
		"mouseupResizePreviewRight",
		"togglePreviewResize",
		"togglePreview",
		"update:offset"
	],
	inject: ["isLoadingOptions"],
	setup(e, t) {
		let n = _(e, "isMobile"), { previewRef: r } = f(), { idLocal: i } = u(), { mousedown: a, mousemove: o, mouseup: s } = d(t, { previewRef: r }), { countAllRowsFormatted: c, currentRow: m, nextAvailableRowIndex: v, previousAvailableRowIndex: y, rowNumber: b, rowNumberFormatted: x } = p(e), { disabledBtnArrowLeft: S, disabledBtnArrowRight: C, toNextRow: w, toPreviousRow: T } = l(e, t, {
			nextAvailableRowIndex: v,
			previousAvailableRowIndex: y,
			rowNumber: b
		});
		return g(() => {
			n.value || t.emit("togglePreviewResize", {
				isOpen: !0,
				previewRef: r.value
			});
		}), h(() => {
			n.value || t.emit("togglePreviewResize", {
				isOpen: !1,
				previewRef: r.value
			});
		}), {
			countAllRowsFormatted: c,
			currentRow: m,
			disabledBtnArrowLeft: S,
			disabledBtnArrowRight: C,
			idLocal: i,
			mousedown: a,
			mousemove: o,
			mouseup: s,
			previewRef: r,
			rowNumber: b,
			rowNumberFormatted: x,
			toNextRow: w,
			toPreviousRow: T
		};
	},
	render() {
		let t = [this.isLoadingTable ? m(a, { skeleton: n(this.skeleton, {
			title: !1,
			rows: 6
		}) }) : m("div", {}, [m(e, {
			class: "a_table__preview_right__header__text",
			tag: "span",
			text: "_A_TABLE_PREVIEW_RIGHT_HEADER_{{rowNumber}}_{{rowNumberFormatted}}_{{countAllRows}}_{{countAllRowsFormatted}}_",
			extra: {
				rowNumber: this.rowNumber,
				rowNumberFormatted: this.rowNumberFormatted,
				countAllRows: this.countAllRows,
				countAllRowsFormatted: this.countAllRowsFormatted
			}
		}), m("div", { class: "a_table__preview_right__header__icons" }, [m(r, {
			class: "a_btn a_btn_transparent_dark a_btn_small",
			disabled: this.disabledBtnArrowLeft,
			iconLeft: v,
			title: "_A_TABLE_PREVIEW_RIGHT_PREVIOUS_ROW_",
			textScreenReader: "_A_TABLE_PREVIEW_RIGHT_PREVIOUS_ROW_",
			onClick: this.toPreviousRow
		}), m(r, {
			class: "a_btn a_btn_transparent_dark a_btn_small",
			disabled: this.disabledBtnArrowRight,
			iconLeft: y,
			title: "_A_TABLE_PREVIEW_RIGHT_NEXT_ROW_",
			textScreenReader: "_A_TABLE_PREVIEW_RIGHT_NEXT_ROW_",
			onClick: this.toNextRow
		})])]), this.isMobile ? "" : m(r, {
			class: "a_btn a_btn_transparent_dark a_table__preview_right__btn_close",
			iconLeft: i,
			iconClass: "a_table__preview_right__btn_close__icon",
			title: "_A_TABLE_PREVIEW_RIGHT_CLOSE_",
			textScreenReader: "_A_TABLE_PREVIEW_RIGHT_CLOSE_",
			onClick: () => this.$emit("closePreview")
		})], l;
		this.isLoadingTable ? l = m(a, { skeleton: n(this.skeleton, {
			title: !1,
			rows: 6
		}) }) : this.$slots.preview ? l = this.$slots.preview({
			row: this.currentRow,
			rowIndex: this.rowIndex
		}) : c();
		let u = [l];
		return this.isMobile ? m(o, {
			hideFooter: !0,
			close: () => this.$emit("closePreview"),
			size: "xxl"
		}, {
			modalHeader: () => t,
			modalBody: () => u
		}) : m("div", {
			ref: "previewRef",
			id: this.idLocal,
			class: "a_table__preview_right",
			style: this.previewStyles,
			tabindex: -1
		}, [
			m(s, {
				class: "a_table__preview_right__resizer",
				direction: "x",
				disabled: this.isLoadingOptions,
				onMousedown: this.mousedown,
				onMousemove: this.mousemove,
				onMouseup: this.mouseup,
				onMouseoutDocument: this.mouseup
			}),
			m(e, {
				class: "a_sr_only",
				text: "_A_TABLE_PREVIEW_RIGHT_ARIA_LABEL_"
			}),
			m("div", { class: "a_table__preview_right__header" }, t),
			m("div", { class: "a_table__preview_right__body" }, u)
		]);
	}
};
//#endregion
export { b as default };
