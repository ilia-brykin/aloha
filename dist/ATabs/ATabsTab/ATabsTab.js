import e from "../../ATranslation/ATranslation.js";
import t from "../../const/placements.js";
import n from "../../AElement/AElement.js";
import r from "../compositionAPI/ATabAPI.js";
import i from "./compositionAPI/AttributesAPI.js";
import a from "./compositionAPI/ChangeAPI.js";
import o from "./compositionAPI/DisabledAPI.js";
import s from "./compositionAPI/LabelAPI.js";
import c from "./compositionAPI/TitleAPI.js";
import { h as l } from "vue";
//#region src/ATabs/ATabsTab/ATabsTab.js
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
			validator: (e) => t.indexOf(e) !== -1
		}
	},
	emits: ["changeTab"],
	setup(e, t) {
		let { idForContent: n, idLocal: l, isActive: u, tabIdLocal: d } = r(e), { isDisabled: f } = o(e), { tabindexLocal: p } = i({ isActive: u }), { changeTabLocal: m } = a(e, t, {
			isDisabled: f,
			tabIdLocal: d
		}), { labelLocal: h } = s(e), { titleLocal: g } = c(e);
		return {
			changeTabLocal: m,
			idForContent: n,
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
		let t = null;
		return this.tab.slotTab && this.$slots[this.tab.slotTab] ? t = this.$slots[this.tab.slotTab]({
			activeTabId: this.activeTabIdLocal,
			contentId: this.idForContent,
			index: this.index,
			isActive: this.isActive,
			parentId: this.parentId,
			tab: this.tab,
			tabId: this.tabIdLocal
		}) : this.$slots.tab ? t = this.$slots.tab({
			activeTabId: this.activeTabIdLocal,
			contentId: this.idForContent,
			index: this.index,
			isActive: this.isActive,
			parentId: this.parentId,
			tab: this.tab,
			tabId: this.tabIdLocal
		}) : this.labelLocal && (t = l(e, {
			html: this.labelLocal,
			tag: "span"
		})), l("li", {
			role: "presentation",
			class: ["a_tabs__list__item", this.tab.classLi]
		}, [l(n, {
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
		}, () => [t])]);
	}
};
//#endregion
export { u as default };
