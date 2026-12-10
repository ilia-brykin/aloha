import e from "../../AButton/AButton.js";
import t from "../../ACloak/ACloak.js";
import n from "../../AModal/AModal.js";
import r from "../../AResizer/AResizer.js";
import i from "../../ATranslation/ATranslation.js";
import { warnPreviewSlotMissing as a } from "../utils/utils.js";
import o from "../../const/AKeysCode.js";
import s from "./compositionAPI/ArrowsAPI.js";
import c from "./compositionAPI/IdAPI.js";
import l from "./compositionAPI/MouseEventsAPI.js";
import u from "../compositionAPI/PreviewRightRewAPI.js";
import d from "./compositionAPI/RowAPI.js";
import f from "../../AIcon/Icons/Close.js";
import { getPropDefault as p } from "../../plugins/AComponentsPlugin.js";
import { mergeSkeleton as m } from "../../ASkeleton/utils/renderSkeleton.js";
import { h, onBeforeUnmount as g, onMounted as _, toRef as v } from "vue";
// src/ATable/ATablePreviewRight/ATablePreviewRight.js
var y = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-arrow-left\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8\"/>\n</svg>", b = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-arrow-right\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8\"/>\n</svg>", x = {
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
			default: () => p({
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
		let n = v(e, "isMobile"), { previewRef: r } = u(), { idLocal: i } = c(), { mousedown: a, mousemove: f, mouseup: p } = l(t, { previewRef: r }), { countAllRowsFormatted: m, currentRow: h, nextAvailableRowIndex: y, previousAvailableRowIndex: b, rowNumber: x, rowNumberFormatted: S } = d(e), { disabledBtnArrowLeft: C, disabledBtnArrowRight: w, toNextRow: T, toPreviousRow: E } = s(e, t, {
			nextAvailableRowIndex: y,
			previousAvailableRowIndex: b,
			rowNumber: x
		});
		return _(() => {
			n.value || t.emit("togglePreviewResize", {
				isOpen: !0,
				previewRef: r.value
			});
		}), g(() => {
			n.value || t.emit("togglePreviewResize", {
				isOpen: !1,
				previewRef: r.value
			});
		}), {
			countAllRowsFormatted: m,
			currentRow: h,
			disabledBtnArrowLeft: C,
			disabledBtnArrowRight: w,
			idLocal: i,
			mousedown: a,
			mousemove: f,
			mouseup: p,
			onKeydown: (e) => {
				e.keyCode === o.escape && (e.stopPropagation(), t.emit("closePreview"));
			},
			previewRef: r,
			rowNumber: x,
			rowNumberFormatted: S,
			toNextRow: T,
			toPreviousRow: E
		};
	},
	render() {
		let o = [this.isLoadingTable ? h(t, { skeleton: m(this.skeleton, {
			title: !1,
			rows: 6
		}) }) : h("div", {}, [h(i, {
			class: "a_table__preview_right__header__text",
			tag: "span",
			text: "_A_TABLE_PREVIEW_RIGHT_HEADER_{{rowNumber}}_{{rowNumberFormatted}}_{{countAllRows}}_{{countAllRowsFormatted}}_",
			extra: {
				rowNumber: this.rowNumber,
				rowNumberFormatted: this.rowNumberFormatted,
				countAllRows: this.countAllRows,
				countAllRowsFormatted: this.countAllRowsFormatted
			}
		}), h("div", { class: "a_table__preview_right__header__icons" }, [h(e, {
			class: "a_btn a_btn_transparent_dark a_btn_small",
			disabled: this.disabledBtnArrowLeft,
			iconLeft: y,
			title: "_A_TABLE_PREVIEW_RIGHT_PREVIOUS_ROW_",
			textScreenReader: "_A_TABLE_PREVIEW_RIGHT_PREVIOUS_ROW_",
			onClick: this.toPreviousRow
		}), h(e, {
			class: "a_btn a_btn_transparent_dark a_btn_small",
			disabled: this.disabledBtnArrowRight,
			iconLeft: b,
			title: "_A_TABLE_PREVIEW_RIGHT_NEXT_ROW_",
			textScreenReader: "_A_TABLE_PREVIEW_RIGHT_NEXT_ROW_",
			onClick: this.toNextRow
		})])]), this.isMobile ? "" : h(e, {
			class: "a_btn a_btn_transparent_dark a_table__preview_right__btn_close",
			iconLeft: f,
			iconClass: "a_table__preview_right__btn_close__icon",
			title: "_A_TABLE_PREVIEW_RIGHT_CLOSE_",
			textScreenReader: "_A_TABLE_PREVIEW_RIGHT_CLOSE_",
			onClick: () => this.$emit("closePreview")
		})], s;
		this.isLoadingTable ? s = h(t, { skeleton: m(this.skeleton, {
			title: !1,
			rows: 6
		}) }) : this.$slots.preview ? s = this.$slots.preview({
			row: this.currentRow,
			rowIndex: this.rowIndex
		}) : a();
		let c = [s];
		return this.isMobile ? h(n, {
			hideFooter: !0,
			close: () => this.$emit("closePreview"),
			size: "xxl"
		}, {
			modalHeader: () => o,
			modalBody: () => c
		}) : h("div", {
			ref: "previewRef",
			id: this.idLocal,
			class: "a_table__preview_right",
			style: this.previewStyles,
			tabindex: -1,
			onKeydown: this.onKeydown
		}, [
			h(r, {
				class: "a_table__preview_right__resizer",
				direction: "x",
				disabled: this.isLoadingOptions,
				onMousedown: this.mousedown,
				onMousemove: this.mousemove,
				onMouseup: this.mouseup,
				onMouseoutDocument: this.mouseup
			}),
			h(i, {
				class: "a_sr_only",
				text: "_A_TABLE_PREVIEW_RIGHT_ARIA_LABEL_"
			}),
			h("div", { class: "a_table__preview_right__header" }, o),
			h("div", { class: "a_table__preview_right__body" }, c)
		]);
	}
};
export { x as default };
