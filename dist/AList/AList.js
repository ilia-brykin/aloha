import { getPropDefault as e } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as t, renderSkeleton as n } from "../ASkeleton/utils/renderSkeleton.js";
import r from "./AListItem/AListItem.js";
import i from "./compositionAPI/PlainTextAPI.js";
import a from "./compositionAPI/TagAPI.js";
import { h as o } from "vue";
import { get as s } from "lodash-es";
//#region src/AList/AList.js
var c = {
	name: "AList",
	props: {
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
		data: {
			type: Array,
			required: !1,
			default: () => []
		},
		isDataSimpleArray: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isHtml: {
			type: Boolean,
			required: !1,
			default: !0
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
			required: !1,
			default: "span"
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
		loading: {
			type: Boolean,
			required: !1
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => e({
				componentName: "AList",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		tag: {
			type: String,
			required: !1,
			default: "ul"
		}
	},
	setup(e) {
		let { tagLocal: t } = a(e), { plainText: n } = i(e);
		return {
			plainText: n,
			tagLocal: t
		};
	},
	render() {
		return this.loading && t(this.skeleton) ? n(this.skeleton, { title: !1 }) : this.isHtml ? o(this.tag, { class: this.classMain }, [this.data.map((e, t) => {
			let n = this.keyId ? s(e, this.keyId) : t;
			return o(r, {
				key: n,
				classItem: this.classItem,
				classMain: this.classMain,
				isDataSimpleArray: this.isDataSimpleArray,
				item: e,
				itemIndex: t,
				keyChildren: this.keyChildren,
				keyId: this.keyId,
				keyLabel: this.keyLabel,
				keyLabelCallback: this.keyLabelCallback,
				labelTag: this.labelTag,
				listItemTag: this.listItemTag,
				separator: this.separator,
				separatorHtml: this.separatorHtml,
				tag: this.tag
			}, this.$slots);
		})]) : o(this.tagLocal, null, this.plainText);
	}
};
//#endregion
export { c as default };
