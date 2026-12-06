import e from "../../../AElement/AElement.js";
import t from "../../ASelect/ASelectLabelElement/ASelectLabelElement.js";
import n from "./compositionAPI/AttributesAPI.js";
import r from "./compositionAPI/EventsAPI.js";
import { h as i } from "vue";
//#region src/ui/AMultiselectOrdered/AMultiselectOrderedItem/AMultiselectOrderedItem.js
var a = {
	name: "AMultiselectOrderedItem",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		btnDeleteClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		btnDeleteIcon: {
			type: String,
			required: !1,
			default: void 0
		},
		btnDeleteTitle: {
			type: String,
			required: !1,
			default: void 0
		},
		btnDownClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		btnDownIcon: {
			type: String,
			required: !1,
			default: void 0
		},
		btnDownTitle: {
			type: String,
			required: !1,
			default: void 0
		},
		btnGroupAriaLabel: {
			type: String,
			required: !1,
			default: void 0
		},
		btnGroupClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		btnUpClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		btnUpIcon: {
			type: String,
			required: !1,
			default: void 0
		},
		btnUpTitle: {
			type: String,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		id: {
			type: String,
			required: !0
		},
		listItemClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		data: {
			type: Object,
			required: !0
		},
		index: {
			type: Number,
			required: !0
		},
		isLastItem: {
			type: Boolean,
			required: !0
		},
		modelValue: {
			type: null,
			required: !0
		},
		slotName: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	emits: [
		"deleteItem",
		"downItem",
		"upItem"
	],
	setup(e, t) {
		let { ariaLabelAttributes: i, getIdBtnDown: a, getIdBtnUp: o, idBtnDelete: s, idBtnDown: c, idBtnUp: l, idSelectLabel: u } = n(e), { deleteItem: d, isFirstItem: f, onDownItem: p, onUpItem: m } = r(e, t, {
			getIdBtnDown: a,
			getIdBtnUp: o
		});
		return {
			ariaLabelAttributes: i,
			deleteItem: d,
			idBtnDelete: s,
			idBtnDown: c,
			idBtnUp: l,
			idSelectLabel: u,
			isFirstItem: f,
			onDownItem: p,
			onUpItem: m
		};
	},
	render() {
		return i("li", { class: [this.listItemClass, { a_m_select_ordered__item_invalid: this.data.__invalidEntry__ }] }, [i(t, {
			id: this.idSelectLabel,
			alwaysTranslate: this.alwaysTranslate,
			data: this.data,
			slotName: this.slotName
		}, this.$slots), i("div", {
			class: this.btnGroupClass,
			role: "group",
			"aria-describedBy": this.idSelectLabel,
			...this.ariaLabelAttributes
		}, [
			i(e, {
				id: this.idBtnUp,
				"aria-disabled": this.disabled || this.isFirstItem,
				class: [this.btnUpClass, { disabled: this.disabled || this.isFirstItem }],
				iconLeft: this.btnUpIcon,
				textScreenReader: this.btnUpTitle,
				title: this.btnUpTitle,
				type: "button",
				onClick: this.onUpItem
			}),
			i(e, {
				id: this.idBtnDown,
				"aria-disabled": this.disabled || this.isLastItem,
				class: [this.btnDownClass, { disabled: this.disabled || this.isLastItem }],
				iconLeft: this.btnDownIcon,
				textScreenReader: this.btnDownTitle,
				title: this.btnDownTitle,
				type: "button",
				onClick: this.onDownItem
			}),
			i(e, {
				id: this.idBtnDelete,
				"aria-disabled": this.disabled,
				class: [this.btnDeleteClass, { disabled: this.disabled }],
				iconLeft: this.btnDeleteIcon,
				textScreenReader: this.btnDeleteTitle,
				title: this.btnDeleteTitle,
				type: "button",
				onClick: this.deleteItem
			})
		])]);
	}
};
//#endregion
export { a as default };
