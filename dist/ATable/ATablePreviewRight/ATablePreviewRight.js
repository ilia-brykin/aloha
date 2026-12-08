import e from "../../ATranslation/ATranslation.js";
import { getPropDefault as t } from "../../plugins/AComponentsPlugin.js";
import { mergeSkeleton as n } from "../../ASkeleton/utils/renderSkeleton.js";
import r from "../../const/AKeysCode.js";
import i from "../../AButton/AButton.js";
import a from "../../AIcon/Icons/Close.js";
import o from "../../ACloak/ACloak.js";
import s from "../../AModal/AModal.js";
import c from "../../AResizer/AResizer.js";
import { warnPreviewSlotMissing as l } from "../utils/utils.js";
import u from "./compositionAPI/ArrowsAPI.js";
import d from "./compositionAPI/IdAPI.js";
import f from "./compositionAPI/MouseEventsAPI.js";
import p from "../compositionAPI/PreviewRightRewAPI.js";
import m from "./compositionAPI/RowAPI.js";
import { h, onBeforeUnmount as g, onMounted as _, toRef as v } from "vue";
//#region src/ATable/ATablePreviewRight/ATablePreviewRight.js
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
		let n = v(e, "isMobile"), { previewRef: i } = p(), { idLocal: a } = d(), { mousedown: o, mousemove: s, mouseup: c } = f(t, { previewRef: i }), { countAllRowsFormatted: l, currentRow: h, nextAvailableRowIndex: y, previousAvailableRowIndex: b, rowNumber: x, rowNumberFormatted: S } = m(e), { disabledBtnArrowLeft: C, disabledBtnArrowRight: w, toNextRow: T, toPreviousRow: E } = u(e, t, {
			nextAvailableRowIndex: y,
			previousAvailableRowIndex: b,
			rowNumber: x
		});
		return _(() => {
			n.value || t.emit("togglePreviewResize", {
				isOpen: !0,
				previewRef: i.value
			});
		}), g(() => {
			n.value || t.emit("togglePreviewResize", {
				isOpen: !1,
				previewRef: i.value
			});
		}), {
			countAllRowsFormatted: l,
			currentRow: h,
			disabledBtnArrowLeft: C,
			disabledBtnArrowRight: w,
			idLocal: a,
			mousedown: o,
			mousemove: s,
			mouseup: c,
			onKeydown: (e) => {
				e.keyCode === r.escape && (e.stopPropagation(), t.emit("closePreview"));
			},
			previewRef: i,
			rowNumber: x,
			rowNumberFormatted: S,
			toNextRow: T,
			toPreviousRow: E
		};
	},
	render() {
		let t = [this.isLoadingTable ? h(o, { skeleton: n(this.skeleton, {
			title: !1,
			rows: 6
		}) }) : h("div", {}, [h(e, {
			class: "a_table__preview_right__header__text",
			tag: "span",
			text: "_A_TABLE_PREVIEW_RIGHT_HEADER_{{rowNumber}}_{{rowNumberFormatted}}_{{countAllRows}}_{{countAllRowsFormatted}}_",
			extra: {
				rowNumber: this.rowNumber,
				rowNumberFormatted: this.rowNumberFormatted,
				countAllRows: this.countAllRows,
				countAllRowsFormatted: this.countAllRowsFormatted
			}
		}), h("div", { class: "a_table__preview_right__header__icons" }, [h(i, {
			class: "a_btn a_btn_transparent_dark a_btn_small",
			disabled: this.disabledBtnArrowLeft,
			iconLeft: y,
			title: "_A_TABLE_PREVIEW_RIGHT_PREVIOUS_ROW_",
			textScreenReader: "_A_TABLE_PREVIEW_RIGHT_PREVIOUS_ROW_",
			onClick: this.toPreviousRow
		}), h(i, {
			class: "a_btn a_btn_transparent_dark a_btn_small",
			disabled: this.disabledBtnArrowRight,
			iconLeft: b,
			title: "_A_TABLE_PREVIEW_RIGHT_NEXT_ROW_",
			textScreenReader: "_A_TABLE_PREVIEW_RIGHT_NEXT_ROW_",
			onClick: this.toNextRow
		})])]), this.isMobile ? "" : h(i, {
			class: "a_btn a_btn_transparent_dark a_table__preview_right__btn_close",
			iconLeft: a,
			iconClass: "a_table__preview_right__btn_close__icon",
			title: "_A_TABLE_PREVIEW_RIGHT_CLOSE_",
			textScreenReader: "_A_TABLE_PREVIEW_RIGHT_CLOSE_",
			onClick: () => this.$emit("closePreview")
		})], r;
		this.isLoadingTable ? r = h(o, { skeleton: n(this.skeleton, {
			title: !1,
			rows: 6
		}) }) : this.$slots.preview ? r = this.$slots.preview({
			row: this.currentRow,
			rowIndex: this.rowIndex
		}) : l();
		let u = [r];
		return this.isMobile ? h(s, {
			hideFooter: !0,
			close: () => this.$emit("closePreview"),
			size: "xxl"
		}, {
			modalHeader: () => t,
			modalBody: () => u
		}) : h("div", {
			ref: "previewRef",
			id: this.idLocal,
			class: "a_table__preview_right",
			style: this.previewStyles,
			tabindex: -1,
			onKeydown: this.onKeydown
		}, [
			h(c, {
				class: "a_table__preview_right__resizer",
				direction: "x",
				disabled: this.isLoadingOptions,
				onMousedown: this.mousedown,
				onMousemove: this.mousemove,
				onMouseup: this.mouseup,
				onMouseoutDocument: this.mouseup
			}),
			h(e, {
				class: "a_sr_only",
				text: "_A_TABLE_PREVIEW_RIGHT_ARIA_LABEL_"
			}),
			h("div", { class: "a_table__preview_right__header" }, t),
			h("div", { class: "a_table__preview_right__body" }, u)
		]);
	}
};
//#endregion
export { x as default };
