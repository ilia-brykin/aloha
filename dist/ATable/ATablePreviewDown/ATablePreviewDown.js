import e from "../../ATranslation/ATranslation.js";
import t from "../../AButton/AButton.js";
import n from "../../AIcon/Icons/Close.js";
import { warnPreviewSlotMissing as r } from "../utils/utils.js";
import i from "./compositionAPI/FocusAPI.js";
import { h as a, onMounted as o } from "vue";
//#region src/ATable/ATablePreviewDown/ATablePreviewDown.js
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
		let { closePreview: t, componentRef: n, onKeydown: r, setFocusToComponent: a } = i(e);
		return o(() => {
			a();
		}), {
			closePreview: t,
			componentRef: n,
			onKeydown: r
		};
	},
	render() {
		return this.$slots.preview || r(), a("div", {
			ref: "componentRef",
			class: "a_table__preview_down",
			tabindex: -1,
			onKeydown: this.onKeydown
		}, [
			a(e, {
				class: "a_sr_only",
				text: "_A_TABLE_PREVIEW_DOWN_ARIA_LABEL_"
			}),
			this.$slots.preview && this.$slots.preview({
				row: this.row,
				rowIndex: this.rowIndex
			}),
			a(t, {
				class: "a_btn a_btn_transparent_dark a_table__preview_down__btn_close",
				iconLeft: n,
				iconClass: "a_table__preview_down__btn_close__icon",
				title: "_A_TABLE_PREVIEW_DOWN_CLOSE_",
				textScreenReader: "_A_TABLE_PREVIEW_DOWN_CLOSE_",
				onClick: this.closePreview
			})
		]);
	}
};
//#endregion
export { s as default };
