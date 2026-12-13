import e from "../../ATranslation/ATranslation.js";
import "../../const/AKeys.js";
import t from "../AMenuSearchPanelBreadcrumbs/AMenuSearchPanelBreadcrumbs.js";
import n from "./compositionAPI/NoneFoundAPI.js";
import r from "./compositionAPI/TextAPI.js";
import { h as i, provide as a } from "vue";
//#region src/AMenu/AMenuSearchPanel/AMenuSearchPanel.js
var o = {
	name: "AMenuSearchPanel",
	props: {
		breadcrumbsLinkClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		breadcrumbsTruncatedDropdownProps: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		dataProParentChildren: {
			type: Object,
			required: !0
		},
		isSearchActive: {
			type: Boolean,
			required: !0
		},
		isSearchBreadcrumbsTruncated: {
			type: Boolean,
			required: !1,
			default: !1
		},
		itemsWithSearch: {
			type: Array,
			required: !0
		},
		menuId: {
			type: String,
			required: !0
		},
		modelSearch: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	setup(e) {
		let { isNoneFound: t } = n(e), { textLocal: i } = r(e, { isNoneFound: t });
		return a("isPanelMain", !1), a("isChildPanelOpen", !1), {
			isNoneFound: t,
			textLocal: i
		};
	},
	render() {
		return this.isSearchActive ? i("div", { class: "a_menu__panels__main a_menu__panel_search" }, [i("div", { class: "a_menu__navbar_top_sub" }, [i(e, {
			class: "a_menu__navbar_top_sub__text",
			tag: "strong",
			text: this.textLocal,
			extra: { count: this.itemsWithSearch.length }
		})]), !this.isNoneFound && i("div", { class: "a_vertical_scroll" }, [i("div", { class: "a_scroll_content" }, [i("ul", { class: "a_menu__listview" }, [this.itemsWithSearch.map((e) => i(t, {
			key: e._a_id,
			breadcrumbsLinkClass: this.breadcrumbsLinkClass,
			breadcrumbsTruncatedDropdownProps: this.breadcrumbsTruncatedDropdownProps,
			dataProParentChildren: this.dataProParentChildren,
			item: e,
			menuId: this.menuId,
			modelSearch: this.modelSearch
		}, this.$slots))])])])]) : null;
	}
};
//#endregion
export { o as default };
