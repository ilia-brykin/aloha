import e from "../../ATranslation/ATranslation.js";
import t from "../compositionAPI/ATabAPI.js";
import n from "./compositionAPI/ContentAPI.js";
import { computed as r, h as i, ref as a, toRef as o, watch as s } from "vue";
//#region src/ATabs/ATabsContent/ATabsContent.js
var c = {
	name: "ATabsContent",
	props: {
		activeTabIdLocal: {
			type: [String, Number],
			required: !0
		},
		index: {
			type: Number,
			required: !0
		},
		keyContent: {
			type: String,
			required: !1,
			default: "content"
		},
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		parentId: {
			type: String,
			required: !0
		},
		renderContent: {
			type: String,
			required: !1,
			default: "all"
		},
		tab: {
			type: Object,
			required: !0
		}
	},
	setup(e) {
		let { idForContent: i, idLocal: c, isActive: l, tabIdLocal: u } = t(e), { contentLocal: d } = n(e), f = o(e, "renderContent"), p = a(!1);
		return s(l, (e) => {
			e && (p.value = !0);
		}, { immediate: !0 }), {
			contentLocal: d,
			isContentRendered: r(() => f.value === "active" ? l.value : f.value !== "once" || p.value),
			idForContent: i,
			idLocal: c,
			isActive: l,
			tabIdLocal: u
		};
	},
	render() {
		let t = null;
		return this.isContentRendered ? this.tab.slotContent && this.$slots[this.tab.slotContent] ? t = this.$slots[this.tab.slotContent]({
			activeTabId: this.activeTabIdLocal,
			contentId: this.idForContent,
			index: this.index,
			isActive: this.isActive,
			parentId: this.parentId,
			tab: this.tab,
			tabId: this.tabIdLocal
		}) : this.$slots.content ? t = this.$slots.content({
			activeTabId: this.activeTabIdLocal,
			contentId: this.idForContent,
			index: this.index,
			isActive: this.isActive,
			parentId: this.parentId,
			tab: this.tab,
			tabId: this.tabIdLocal
		}) : this.contentLocal && (t = i(e, { html: this.contentLocal })) : t = null, i("div", {
			id: this.idForContent,
			"aria-labelledby": this.idLocal,
			class: ["a_tabs__content", { a_tabs__content_show: this.isActive }],
			role: "tabpanel",
			tabindex: 0
		}, [t]);
	}
};
//#endregion
export { c as default };
