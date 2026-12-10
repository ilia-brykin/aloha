import e from "../../AButton/AButton.js";
import t from "../../ATranslation/ATranslation.js";
import { warnPreviewSlotMissing as n } from "../utils/utils.js";
import r from "./compositionAPI/FocusAPI.js";
import i from "../../AIcon/Icons/Close.js";
import { h as a, onMounted as o } from "vue";
// src/ATable/ATablePreviewDown/ATablePreviewDown.js
var s = {
	name: "ATablePreviewDown",
	props: {
		row: {
			type: Object,
			required: !0
		},
		rowIndex: {
			type: Number,
			required: !0
		}
	},
	setup(e) {
		let { closePreview: t, componentRef: n, onKeydown: i, setFocusToComponent: a } = r(e);
		return o(() => {
			a();
		}), {
			closePreview: t,
			componentRef: n,
			onKeydown: i
		};
	},
	render() {
		return this.$slots.preview || n(), a("div", {
			ref: "componentRef",
			class: "a_table__preview_down",
			tabindex: -1,
			onKeydown: this.onKeydown
		}, [
			a(t, {
				class: "a_sr_only",
				text: "_A_TABLE_PREVIEW_DOWN_ARIA_LABEL_"
			}),
			this.$slots.preview && this.$slots.preview({
				row: this.row,
				rowIndex: this.rowIndex
			}),
			a(e, {
				class: "a_btn a_btn_transparent_dark a_table__preview_down__btn_close",
				iconLeft: i,
				iconClass: "a_table__preview_down__btn_close__icon",
				title: "_A_TABLE_PREVIEW_DOWN_CLOSE_",
				textScreenReader: "_A_TABLE_PREVIEW_DOWN_CLOSE_",
				onClick: this.closePreview
			})
		]);
	}
};
export { s as default };
