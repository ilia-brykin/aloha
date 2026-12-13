import e from "../../directives/ASafeHtml.js";
import t from "./compositionAPI/ChildrenAPI.js";
import n from "./compositionAPI/LabelAPI.js";
import r from "../AList.js";
import { h as i, withDirectives as a } from "vue";
//#region src/AList/AListItem/AListItem.js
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
	setup(e) {
		let { children: r, hasChildren: i } = t(e), { label: a } = n(e);
		return {
			children: r,
			hasChildren: i,
			label: a
		};
	},
	render() {
		let t = [
			this.$slots.listItem ? this.$slots.listItem({
				item: this.item,
				itemIndex: this.itemIndex
			}) : a(i(this.labelTag), [[e, this.label]]),
			this.separator ? i("span", {}, this.separator) : "",
			this.hasChildren ? i(r, {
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
			this.separatorHtml ? a(i("div"), [[e, this.separatorHtml]]) : ""
		];
		return i(this.listItemTag, { class: this.classItem }, this.isVirtual ? [i("div", { class: "a_list_virtual__content" }, t)] : t);
	}
};
//#endregion
export { o as default };
