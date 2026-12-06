import { getTranslatedAttributes as e } from "../ATranslation/compositionAPI/UtilsAPI.js";
import { getPropDefault as t } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as n, renderSkeleton as r } from "../ASkeleton/utils/renderSkeleton.js";
import i from "../const/placements.js";
import a from "./ATabsContent/ATabsContent.js";
import o from "./ATabsTab/ATabsTab.js";
import s from "./compositionAPI/ActiveAPI.js";
import c from "./compositionAPI/KeyboardAPI.js";
import { h as l, toRef as u, watch as d } from "vue";
import { uniqueId as f } from "lodash-es";
//#region src/ATabs/ATabs.js
var p = {
	name: "ATabs",
	props: {
		activation: {
			type: String,
			required: !1,
			default: "auto",
			validator: (e) => ["auto", "manual"].indexOf(e) !== -1
		},
		ariaLabel: {
			type: String,
			required: !1,
			default: void 0
		},
		ariaLabelledby: {
			type: String,
			required: !1,
			default: void 0
		},
		activeTabId: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		data: {
			type: Array,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !1,
			default: () => f("a_tabs_")
		},
		isBoxed: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isChangeOutside: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isTitleHtml: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isVertical: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		keyActive: {
			type: String,
			required: !1,
			default: "active"
		},
		keyContent: {
			type: String,
			required: !1,
			default: "content"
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
		renderContent: {
			type: String,
			required: !1,
			default: "all",
			validator: (e) => [
				"all",
				"active",
				"once"
			].indexOf(e) !== -1
		},
		loading: {
			type: Boolean,
			required: !1
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => t({
				componentName: "ATabs",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		titlePlacement: {
			type: String,
			required: !1,
			default: "top",
			validator: (e) => i.indexOf(e) !== -1
		}
	},
	emits: ["change", "update:activeTabId"],
	setup(e, t) {
		let n = u(e, "activeTabId"), { activeTabIdShown: r, changeTab: i, initActiveTabIdLocal: a, setActiveTabIdLocal: o, tabs: l } = s(e, t), { onKeydownTablist: f } = c(e, {
			changeTab: i,
			tabs: l
		});
		return a(), d(n, () => {
			o();
		}), {
			activeTabIdShown: r,
			changeTab: i,
			onKeydownTablist: f,
			tabs: l
		};
	},
	render() {
		return this.loading && n(this.skeleton) ? l("div", {
			id: this.id,
			class: "a_tabs"
		}, [r(this.skeleton, {
			title: !1,
			rows: 4
		})]) : l("div", {
			id: this.id,
			class: ["a_tabs", {
				a_tabs_boxed: this.isBoxed,
				a_tabs_vertical: this.isVertical
			}]
		}, [l("div", { class: "a_tabs__box" }, [l("ul", {
			class: "a_tabs__list",
			role: "tablist",
			"aria-orientation": this.isVertical ? "vertical" : void 0,
			"aria-labelledby": this.ariaLabelledby,
			...e({
				attr: "aria-label",
				placeholder: this.ariaLabel
			}),
			onKeydown: this.onKeydownTablist
		}, [this.data.map((e, t) => l(o, {
			key: this.tabs[t].tabId,
			activeTabIdLocal: this.activeTabIdShown,
			disabled: this.disabled,
			index: t,
			isTitleHtml: this.isTitleHtml,
			keyDisabled: this.keyDisabled,
			keyId: this.keyId,
			keyLabel: this.keyLabel,
			keyTitle: this.keyTitle,
			parentId: this.id,
			tab: e,
			titlePlacement: this.titlePlacement,
			onChangeTab: this.changeTab
		}, this.$slots))])]), l("div", { class: "a_tabs__contents" }, [this.data.map((e, t) => l(a, {
			key: this.tabs[t].tabId,
			activeTabIdLocal: this.activeTabIdShown,
			index: t,
			keyContent: this.keyContent,
			keyId: this.keyId,
			parentId: this.id,
			renderContent: this.renderContent,
			tab: e
		}, this.$slots))])]);
	}
};
//#endregion
export { p as default };
