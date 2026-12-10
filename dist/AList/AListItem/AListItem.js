import e from "./compositionAPI/ChildrenAPI.js";
import t from "./compositionAPI/LabelAPI.js";
import n from "../AList.js";
import r from "../../directives/ASafeHtml.js";
import { h as i, withDirectives as a } from "vue";
// src/AList/AListItem/AListItem.js
var o = {
	name: "AListItem",
	props: {
		isVirtual: {
			type: Boolean,
			required: !1
		},
		classItem: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		classMain: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		item: {
			type: [
				Object,
				String,
				Number,
				Array
			],
			required: !0
		},
		itemIndex: {
			type: Number,
			required: !0
		},
		isDataSimpleArray: {
			type: Boolean,
			required: !1,
			default: !1
		},
		keyChildren: {
			type: String,
			required: !1,
			default: void 0
		},
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		keyLabel: {
			type: String,
			required: !1,
			default: void 0
		},
		keyLabelCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		labelTag: {
			type: String,
			required: !0
		},
		listItemTag: {
			type: String,
			required: !1,
			default: "li"
		},
		separator: {
			type: String,
			required: !1,
			default: void 0
		},
		separatorHtml: {
			type: String,
			required: !1,
			default: void 0
		},
		tag: {
			type: String,
			required: !0
		}
	},
	setup(n) {
		let { children: r, hasChildren: i } = e(n), { label: a } = t(n);
		return {
			children: r,
			hasChildren: i,
			label: a
		};
	},
	render() {
		let e = [
			this.$slots.listItem ? this.$slots.listItem({
				item: this.item,
				itemIndex: this.itemIndex
			}) : a(i(this.labelTag), [[r, this.label]]),
			this.separator ? i("span", {}, this.separator) : "",
			this.hasChildren ? i(n, {
				classItem: this.classItem,
				classMain: this.classMain,
				data: this.children,
				isDataSimpleArray: this.isDataSimpleArray,
				keyChildren: this.keyChildren,
				keyId: this.keyId,
				keyLabel: this.keyLabel,
				keyLabelCallback: this.keyLabelCallback,
				labelTag: this.labelTag,
				listItemTag: this.listItemTag,
				separator: this.separator,
				separatorHtml: this.separatorHtml,
				tag: this.tag
			}, this.$slots) : "",
			this.separatorHtml ? a(i("div"), [[r, this.separatorHtml]]) : ""
		];
		return i(this.listItemTag, { class: this.classItem }, this.isVirtual ? [i("div", { class: "a_list_virtual__content" }, e)] : e);
	}
};
export { o as default };
