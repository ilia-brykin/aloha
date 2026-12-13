import e from "../../../AElement/AElement.js";
import t from "../AValidatedJsonModalCreateOrUpdate/AValidatedJsonModalCreateOrUpdate.js";
import n from "./compositionAPI/DeleteAPI.js";
import r from "./compositionAPI/DetailsAPI.js";
import i from "./compositionAPI/IdAPI.js";
import a from "./compositionAPI/LabelAPI.js";
import o from "./compositionAPI/MoveAPI.js";
import s from "./compositionAPI/UpdateAPI.js";
import c from "../../AFieldset/AFieldset.js";
import { h as l } from "vue";
//#region src/ui/AValidatedJson/AValidatedJsonItem/AValidatedJsonItem.js
var u = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-down\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/>\n</svg>", d = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-up\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z\"/>\n</svg>", f = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-pencil-fill\" viewBox=\"0 0 16 16\">\n  <path d=\"M12.854.146a.5.5 0 0 0-.707 0L10.5 1.793 14.207 5.5l1.647-1.646a.5.5 0 0 0 0-.708zm.646 6.061L9.793 2.5 3.293 9H3.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.207zm-7.468 7.468A.5.5 0 0 1 6 13.5V13h-.5a.5.5 0 0 1-.5-.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.5-.5V10h-.5a.5.5 0 0 1-.175-.032l-.179.178a.5.5 0 0 0-.11.168l-2 5a.5.5 0 0 0 .65.65l5-2a.5.5 0 0 0 .168-.11z\"/>\n</svg>", p = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-trash\" viewBox=\"0 0 16 16\">\n  <path d=\"M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z\"/>\n  <path d=\"M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z\"/>\n</svg>", m = {
	name: "AValidatedJsonItem",
	props: {
		children: {
			type: Array,
			required: !0
		},
		deactivateOrdering: {
			type: Boolean,
			required: !1
		},
		deactivatePreview: {
			type: Boolean,
			required: !1
		},
		elementLabel: {
			type: String,
			required: !0
		},
		elementTemplate: {
			type: String,
			required: !1,
			default: "{{ elementLabel }}"
		},
		errors: {
			type: [Array, Object],
			required: !1,
			default: void 0
		},
		hidePosition: {
			type: Boolean,
			required: !1
		},
		isLast: {
			type: Boolean,
			required: !1
		},
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		mode: {
			type: String,
			required: !0,
			validator: (e) => ["list", "json"].includes(e)
		},
		modelAll: {
			type: Array,
			required: !0
		},
		modelIndex: {
			type: Number,
			required: !0
		},
		modelItem: {
			type: Object,
			required: !0
		},
		parentHtmlId: {
			type: String,
			required: !0
		},
		parentId: {
			type: String,
			required: !0
		},
		readonly: {
			type: Boolean,
			required: !1,
			default: void 0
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
		typedBaseId: {
			type: String,
			required: !1,
			default: void 0
		},
		typedChildren: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		uniqueChildrenIds: {
			type: Array,
			required: !1,
			default: () => []
		},
		useFlatModel: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: [
		"delete",
		"move",
		"update"
	],
	setup(e, t) {
		let { idLocal: c } = i(e), { label: l } = a(e), { btnMoveDownId: u, btnMoveUpId: d, canMove: f, disabledMoveDown: p, disabledMoveUp: m, moveDown: h, moveUp: g } = o(e, t), { btnDeleteId: _, openDeleteConfirm: v } = n(e, t), { btnOpenModalUpdateId: y, closeModalUpdate: b, isModalUpdateVisible: x, openModalUpdate: S } = s(e, t), { btnToggleDetailsId: C, detailsId: w, iconBtnToggleDetails: T, isDetailsVisible: E, titleBtnToggleDetails: D, toggleDetails: O } = r(e);
		return {
			btnDeleteId: _,
			btnMoveDownId: u,
			btnMoveUpId: d,
			btnOpenModalUpdateId: y,
			btnToggleDetailsId: C,
			canMove: f,
			closeModalUpdate: b,
			detailsId: w,
			disabledMoveDown: p,
			disabledMoveUp: m,
			iconBtnToggleDetails: T,
			idLocal: c,
			isDetailsVisible: E,
			isModalUpdateVisible: x,
			label: l,
			moveDown: h,
			moveUp: g,
			openDeleteConfirm: v,
			openModalUpdate: S,
			titleBtnToggleDetails: D,
			toggleDetails: O
		};
	},
	render() {
		return l("li", {
			id: this.idLocal,
			class: "a_list_group__item"
		}, [
			l("div", { class: "a_d_flex a_justify_content_between a_align_items_center" }, [
				this.deactivatePreview ? "" : l(e, {
					id: this.btnToggleDetailsId,
					class: "a_btn a_btn_secondary a_mr_4 test_toggle_details",
					iconLeft: this.iconBtnToggleDetails,
					title: this.titleBtnToggleDetails,
					textScreenReader: this.titleBtnToggleDetails,
					type: "button",
					onClick: this.toggleDetails
				}),
				l("strong", { class: ["a_validated_json_list__item__label", { a_validated_json_list__item__label_error: this.errors }] }, this.label),
				this.readonly ? "" : l("div", {
					class: "a_btn_group a_ml_4",
					role: "group"
				}, [
					this.canMove ? l(e, {
						id: this.btnMoveUpId,
						"aria-disabled": this.disabledMoveUp,
						class: "a_btn a_btn_secondary test_move_up",
						iconLeft: d,
						title: "_A_VALIDATED_JSON_MOVE_UP_",
						textScreenReader: "_A_VALIDATED_JSON_MOVE_UP_",
						type: "button",
						onClick: this.moveUp
					}) : "",
					this.canMove ? l(e, {
						id: this.btnMoveDownId,
						"aria-disabled": this.disabledMoveDown,
						class: "a_btn a_btn_secondary test_move_down",
						iconLeft: u,
						title: "_A_VALIDATED_JSON_MOVE_DOWN_",
						textScreenReader: "_A_VALIDATED_JSON_MOVE_DOWN_",
						type: "button",
						onClick: this.moveDown
					}) : "",
					l(e, {
						id: this.btnOpenModalUpdateId,
						class: "a_btn a_btn_secondary test_edit",
						iconLeft: f,
						title: "_A_VALIDATED_JSON_ELEMENT_UPDATE_",
						textScreenReader: "_A_VALIDATED_JSON_ELEMENT_UPDATE_",
						type: "button",
						onClick: this.openModalUpdate
					}),
					l(e, {
						id: this.btnDeleteId,
						class: "a_btn a_btn_danger test_remove",
						iconLeft: p,
						title: "_A_VALIDATED_JSON_ELEMENT_REMOVE_",
						textScreenReader: "_A_VALIDATED_JSON_ELEMENT_REMOVE_",
						type: "button",
						onClick: this.openDeleteConfirm
					})
				])
			]),
			this.isDetailsVisible ? l("div", { class: "a_ml_6 a_mt_2 a_px_4" }, [l(c, {
				children: this.children,
				idPrefix: this.parentHtmlId,
				modelValue: this.modelItem,
				readonly: !0,
				readonlyValueParentClass: this.readonlyValueParentClass,
				skipOwnIdInModelPath: !0,
				slotNamePrepend: "singlePrepend",
				useFlatModel: this.useFlatModel
			}, this.$slots)]) : "",
			this.isModalUpdateVisible ? l(t, {
				children: this.children,
				close: this.closeModalUpdate,
				currentIndex: this.modelIndex,
				currentModel: this.modelItem,
				elementLabelTranslated: this.elementLabel,
				errors: this.errors,
				isCreate: !1,
				keyId: this.keyId,
				mode: this.mode,
				modelAll: this.modelAll,
				selectorCloseIds: this.btnOpenModalUpdateId,
				typedBaseId: this.typedBaseId,
				typedChildren: this.typedChildren,
				uniqueChildrenIds: this.uniqueChildrenIds
			}) : ""
		]);
	}
};
//#endregion
export { m as default };
