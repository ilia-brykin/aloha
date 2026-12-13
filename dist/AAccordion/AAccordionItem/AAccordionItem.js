import e from "../../AIcon/AIcon.js";
import t from "../../ATranslation/ATranslation.js";
import n from "./compositionAPI/AttributesAPI.js";
import r from "./compositionAPI/ChildrenAPI.js";
import i from "./compositionAPI/ClassAPI.js";
import "../../const/AKeys.js";
import a from "./compositionAPI/ToggleAPI.js";
import o from "./compositionAPI/VisibleAPI.js";
import { h as s, inject as c, onBeforeUnmount as l, resolveComponent as u, watch as d } from "vue";
//#region src/AAccordion/AAccordionItem/AAccordionItem.js
var f = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-down\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/>\n</svg>", p = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-up\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z\"/>\n</svg>", m = {
	name: "AAccordionItem",
	props: {
		isParentOpen: {
			type: Boolean,
			required: !0
		},
		item: {
			type: Object,
			required: !0
		},
		itemIndex: {
			type: Number,
			required: !0
		},
		itemsCount: {
			type: Number,
			required: !1,
			default: 1
		},
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		parentsIds: {
			type: Array,
			required: !1,
			default: () => []
		},
		parentIndexes: {
			type: Array,
			required: !1,
			default: () => []
		}
	},
	inject: [
		"classBody",
		"classHeader",
		"id",
		"withGap"
	],
	setup(e) {
		let { closeItemIfOpen: t, currentId: s, isOpen: u, parentIndexesForChild: f, parentsIdsForChild: p, toggleLocal: m } = a(e), { children: h, hasChildren: g } = r(e), { classBodyLocal: _, classButtonLocal: v, classHeaderLocal: y } = i(e), { isBodyVisible: b, isOpenFirst: x, isRender: S } = o(e), C = c("alwaysTranslate"), w = c("extra"), { buttonAttributes: T, buttonTag: E, collapseAttributes: D, contentLocal: O, headerTagLocal: k, idForCollapse: A, isCaretLocal: j, labelLocal: M } = n(e, {
			classButtonLocal: v,
			isOpen: u,
			toggleLocal: m,
			currentId: s
		});
		return d(u, (e) => {
			e && !x.value && (x.value = !0);
		}, { immediate: !0 }), l(() => {
			t();
		}), {
			alwaysTranslate: C,
			buttonAttributes: T,
			buttonTag: E,
			children: h,
			collapseAttributes: D,
			extra: w,
			headerTagLocal: k,
			classBodyLocal: _,
			classButtonLocal: v,
			classHeaderLocal: y,
			contentLocal: O,
			currentId: s,
			hasChildren: g,
			idForCollapse: A,
			isCaretLocal: j,
			isBodyVisible: b,
			isOpen: u,
			isRender: S,
			labelLocal: M,
			parentIndexesForChild: f,
			parentsIdsForChild: p
		};
	},
	render() {
		let n = [];
		return this.isBodyVisible && (n = [this.item.slotContent && this.$slots[this.item.slotContent] ? this.$slots[this.item.slotContent]({
			item: this.item,
			itemIndex: this.itemIndex,
			parentsIds: this.parentsIds,
			parentIndexes: this.parentIndexes,
			id: this.id,
			currentId: this.currentId
		}) : this.$slots.accordionContent ? this.$slots.accordionContent({
			item: this.item,
			itemIndex: this.itemIndex,
			parentsIds: this.parentsIds,
			parentIndexes: this.parentIndexes,
			id: this.id,
			currentId: this.currentId
		}) : this.contentLocal && s(t, {
			tag: "div",
			alwaysTranslate: this.alwaysTranslate,
			extra: this.item.extra || this.extra,
			html: this.contentLocal
		}), this.hasChildren && s("div", { class: ["a_accordion"] }, [this.children.map((e, t) => s(u("AAccordionItem"), {
			key: e._a_id,
			item: e,
			itemIndex: t,
			itemsCount: this.children.length,
			isParentOpen: this.isOpen,
			parentsIds: this.parentsIdsForChild,
			parentIndexes: this.parentIndexesForChild,
			keyId: this.keyId
		}, this.$slots))])]), this.isRender && s("div", { class: ["a_accordion__item", {
			a_accordion__item_with_gap: this.withGap,
			a_accordion__item_open: this.isOpen,
			a_accordion__item_close: !this.isOpen
		}] }, [s(this.headerTagLocal, { class: [
			"a_accordion__header",
			this.classHeader,
			this.classHeaderLocal
		] }, [s(this.buttonTag, this.buttonAttributes, [
			this.item.slotButton && this.$slots[this.item.slotButton] ? this.$slots[this.item.slotButton]({
				item: this.item,
				itemIndex: this.itemIndex,
				parentsIds: this.parentsIds,
				parentIndexes: this.parentIndexes,
				id: this.id,
				currentId: this.currentId
			}) : this.$slots.accordionButton && this.$slots.accordionButton({
				item: this.item,
				itemIndex: this.itemIndex,
				parentsIds: this.parentsIds,
				parentIndexes: this.parentIndexes,
				id: this.id,
				currentId: this.currentId
			}),
			this.labelLocal && s(t, {
				tag: "span",
				alwaysTranslate: this.alwaysTranslate,
				extra: this.item.extra || this.extra,
				html: this.labelLocal
			}),
			this.isCaretLocal && s(e, {
				class: "a_accordion__button__icon",
				icon: this.isOpen ? p : f
			})
		])]), s("div", {
			...this.collapseAttributes,
			class: ["a_accordion__collapse_box", { a_accordion__collapse_box_show: this.isOpen }]
		}, [s("div", { class: [
			"a_accordion__body",
			this.classBody,
			this.classBodyLocal
		] }, n)])]);
	}
};
//#endregion
export { m as default };
