import e from "./ATabsContent/ATabsContent.js";
import t from "./ATabsTab/ATabsTab.js";
import n from "./compositionAPI/ActiveAPI.js";
import r from "./compositionAPI/KeyboardAPI.js";
import { getTranslatedAttributes as i } from "../ATranslation/compositionAPI/UtilsAPI.js";
import a from "../const/placements.js";
import { getPropDefault as o } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as s, renderSkeleton as c } from "../ASkeleton/utils/renderSkeleton.js";
import { h as l, toRef as u, watch as d } from "vue";
import { uniqueId as f } from "lodash-es";
// src/ATabs/ATabs.js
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
			default: () => o({
				componentName: "ATabs",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		titlePlacement: {
			type: String,
			required: !1,
			default: "top",
			validator: (e) => a.indexOf(e) !== -1
		}
	},
	emits: ["change", "update:activeTabId"],
	setup(e, t) {
		let i = u(e, "activeTabId"), { activeTabIdShown: a, changeTab: o, initActiveTabIdLocal: s, setActiveTabIdLocal: c, tabs: l } = n(e, t), { onKeydownTablist: f } = r(e, {
			changeTab: o,
			tabs: l
		});
		return s(), d(i, () => {
			c();
		}), {
			activeTabIdShown: a,
			changeTab: o,
			onKeydownTablist: f,
			tabs: l
		};
	},
	render() {
		return this.loading && s(this.skeleton) ? l("div", {
			id: this.id,
			class: "a_tabs"
		}, [c(this.skeleton, {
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
			...i({
				attr: "aria-label",
				placeholder: this.ariaLabel
			}),
			onKeydown: this.onKeydownTablist
		}, [this.data.map((e, n) => l(t, {
			key: this.tabs[n].tabId,
			activeTabIdLocal: this.activeTabIdShown,
			disabled: this.disabled,
			index: n,
			isTitleHtml: this.isTitleHtml,
			keyDisabled: this.keyDisabled,
			keyId: this.keyId,
			keyLabel: this.keyLabel,
			keyTitle: this.keyTitle,
			parentId: this.id,
			tab: e,
			titlePlacement: this.titlePlacement,
			onChangeTab: this.changeTab
		}, this.$slots))])]), l("div", { class: "a_tabs__contents" }, [this.data.map((t, n) => l(e, {
			key: this.tabs[n].tabId,
			activeTabIdLocal: this.activeTabIdShown,
			index: n,
			keyContent: this.keyContent,
			keyId: this.keyId,
			parentId: this.id,
			renderContent: this.renderContent,
			tab: t
		}, this.$slots))])]);
	}
};
export { p as default };
