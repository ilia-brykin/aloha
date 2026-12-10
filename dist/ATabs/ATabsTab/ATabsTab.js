import e from "../../AElement/AElement.js";
import t from "../../ATranslation/ATranslation.js";
import n from "../compositionAPI/ATabAPI.js";
import r from "./compositionAPI/AttributesAPI.js";
import i from "./compositionAPI/ChangeAPI.js";
import a from "./compositionAPI/DisabledAPI.js";
import o from "./compositionAPI/LabelAPI.js";
import s from "./compositionAPI/TitleAPI.js";
import c from "../../const/placements.js";
import { h as l } from "vue";
// src/ATabs/ATabsTab/ATabsTab.js
var u = {
	name: "ATabsTab",
	props: {
		activeTabIdLocal: {
			type: [String, Number],
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		index: {
			type: Number,
			required: !0
		},
		isTitleHtml: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		keyDisabled: {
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
			default: "label"
		},
		keyTitle: {
			type: String,
			required: !1,
			default: "title"
		},
		parentId: {
			type: String,
			required: !0
		},
		tab: {
			type: Object,
			required: !0
		},
		titlePlacement: {
			type: String,
			required: !1,
			default: "top",
			validator: (e) => c.indexOf(e) !== -1
		}
	},
	emits: ["changeTab"],
	setup(e, t) {
		let { idForContent: c, idLocal: l, isActive: u, tabIdLocal: d } = n(e), { isDisabled: f } = a(e), { tabindexLocal: p } = r({ isActive: u }), { changeTabLocal: m } = i(e, t, {
			isDisabled: f,
			tabIdLocal: d
		}), { labelLocal: h } = o(e), { titleLocal: g } = s(e);
		return {
			changeTabLocal: m,
			idForContent: c,
			idLocal: l,
			isActive: u,
			isDisabled: f,
			labelLocal: h,
			tabindexLocal: p,
			tabIdLocal: d,
			titleLocal: g
		};
	},
	render() {
		let n = null;
		return this.tab.slotTab && this.$slots[this.tab.slotTab] ? n = this.$slots[this.tab.slotTab]({
			activeTabId: this.activeTabIdLocal,
			contentId: this.idForContent,
			index: this.index,
			isActive: this.isActive,
			parentId: this.parentId,
			tab: this.tab,
			tabId: this.tabIdLocal
		}) : this.$slots.tab ? n = this.$slots.tab({
			activeTabId: this.activeTabIdLocal,
			contentId: this.idForContent,
			index: this.index,
			isActive: this.isActive,
			parentId: this.parentId,
			tab: this.tab,
			tabId: this.tabIdLocal
		}) : this.labelLocal && (n = l(t, {
			html: this.labelLocal,
			tag: "span"
		})), l("li", {
			role: "presentation",
			class: ["a_tabs__list__item", this.tab.classLi]
		}, [l(e, {
			id: this.idLocal,
			"aria-controls": this.idForContent,
			"aria-disabled": this.isDisabled || void 0,
			"aria-selected": this.isActive ? "true" : "false",
			class: [
				"a_tabs__list__link",
				this.tab.class,
				{
					a_tabs__list__link_active: this.isActive,
					a_tabs__list__link_disabled: this.isDisabled
				}
			],
			classDefault: "",
			isTitleHtml: this.isTitleHtml,
			role: "tab",
			tabindex: this.tabindexLocal,
			tag: "button",
			titlePlacement: this.titlePlacement,
			type: "button",
			title: this.titleLocal,
			onClick: this.changeTabLocal
		}, () => [n])]);
	}
};
export { u as default };
