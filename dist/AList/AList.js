import e from "./AListItem/AListItem.js";
import t from "./compositionAPI/PlainTextAPI.js";
import n from "./compositionAPI/TagAPI.js";
import r from "./compositionAPI/VirtualAPI.js";
import { getVirtualProps as i } from "../compositionAPI/VirtualListAPI.js";
import { getPropDefault as a } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as o, renderSkeleton as s } from "../ASkeleton/utils/renderSkeleton.js";
import { h as c } from "vue";
import { get as l } from "lodash-es";
// src/AList/AList.js
var u = {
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
			default: () => a({
				componentName: "AList",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		tag: {
			type: String,
			required: !1,
			default: "ul"
		},
		...i({ componentName: "AList" }),
		virtualHeight: {
			type: [Number, String],
			required: !1,
			default: () => a({
				componentName: "AList",
				propName: "virtualHeight"
			})
		}
	},
	setup(e) {
		let { tagLocal: i } = n(e), { plainText: a } = t(e), { isVirtualActive: o, onFocusinVirtual: s, onFocusoutVirtual: c, virtualBlockTop: l, virtualItems: u, virtualItemSizeLocal: d, virtualListRef: f, virtualScrollRef: p, virtualStyleScroll: m, virtualTotalHeight: h } = r(e);
		return {
			isVirtualActive: o,
			onFocusinVirtual: s,
			onFocusoutVirtual: c,
			plainText: a,
			tagLocal: i,
			virtualBlockTop: l,
			virtualItems: u,
			virtualItemSizeLocal: d,
			virtualListRef: f,
			virtualScrollRef: p,
			virtualStyleScroll: m,
			virtualTotalHeight: h
		};
	},
	render() {
		if (this.loading && o(this.skeleton)) return s(this.skeleton, { title: !1 });
		let t = ({ item: t, itemIndex: n, attributes: r }) => {
			let i = this.keyId ? l(t, this.keyId) : n;
			return c(e, {
				key: i,
				...r,
				classItem: this.classItem,
				classMain: this.classMain,
				isDataSimpleArray: this.isDataSimpleArray,
				item: t,
				itemIndex: n,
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
		};
		if (this.isVirtualActive) {
			let e = this.data.length, n = this.tag === "ol", r = c(this.tag, {
				ref: "virtualListRef",
				class: [this.classMain, "a_list_virtual"],
				style: {
					height: `${this.virtualTotalHeight}px`,
					paddingInlineStart: n && `${e}`.length > 3 ? `calc(${`${e}`.length + 1}ch + 0.75rem)` : void 0
				},
				onFocusin: this.onFocusinVirtual,
				onFocusout: this.onFocusoutVirtual
			}, [c(this.listItemTag, {
				key: "a_list_virtual_spacer",
				"aria-hidden": "true",
				class: "a_list_virtual__spacer",
				role: "presentation",
				style: { height: `${this.virtualBlockTop}px` }
			}), ...this.virtualItems.map(({ item: r, itemIndex: i, pinnedStyle: a }) => t({
				item: r,
				itemIndex: i,
				attributes: {
					"aria-posinset": i + 1,
					"aria-setsize": e,
					class: "a_list_virtual__item",
					"data-virtual-index": i,
					isVirtual: !0,
					style: {
						height: `${this.virtualItemSizeLocal}px`,
						...a
					},
					value: n ? i + 1 : void 0
				}
			}))]);
			return this.virtualStyleScroll ? c("div", {
				ref: "virtualScrollRef",
				class: "a_list_virtual__scroll",
				style: this.virtualStyleScroll,
				tabindex: 0
			}, [r]) : r;
		}
		return this.isHtml ? c(this.tag, { class: this.classMain }, [this.data.map((e, n) => t({
			item: e,
			itemIndex: n
		}))]) : c(this.tagLocal, null, this.plainText);
	}
};
export { u as default };
