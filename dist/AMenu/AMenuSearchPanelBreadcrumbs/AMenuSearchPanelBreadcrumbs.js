import e from "../../AButton/AButton.js";
import t from "../../ADropdown/ADropdown.js";
import n from "../AMenuPanelLink/AMenuPanelLink.js";
import r from "./compositionAPI/BreadcrumbsItemsAPI.js";
import i from "./compositionAPI/EventsAPI.js";
import { h as a } from "vue";
//#region src/AMenu/AMenuSearchPanelBreadcrumbs/AMenuSearchPanelBreadcrumbs.js
var o = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-three-dots\" viewBox=\"0 0 16 16\">\n  <path d=\"M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3\"/>\n</svg>", s = {
	name: "AMenuSearchPanelBreadcrumbs",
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
		item: {
			type: Object,
			required: !0
		},
		isSearchBreadcrumbsTruncated: {
			type: Boolean,
			required: !1,
			default: !1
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
		let { breadcrumbsItems: t } = r(e), { goTo: n, goToKeydown: a } = i();
		return {
			breadcrumbsItems: t,
			goTo: n,
			goToKeydown: a
		};
	},
	render() {
		return a("li", {}, [a("ul", { class: "a_menu__breadcrumb__ul a_menu__breadcrumb__ul_search" }, [a("li", {}, [a(t, {
			buttonClass: "a_btn a_btn_secondary a_btn_small a_menu__breadcrumb__ul_truncated__btn",
			buttonIconLeft: o,
			buttonTextScreenReader: "_A_MENU_2_BREADCRUMB_SHOW_BTN_",
			buttonTitle: "_A_MENU_2_BREADCRUMB_SHOW_BTN_",
			dropdownClass: "a_menu__breadcrumb__ul_truncated__dropdown",
			hasCaret: !1,
			inBody: !0,
			...this.breadcrumbsTruncatedDropdownProps
		}, { dropdown: () => [this.breadcrumbsItems.map((t) => a("li", {
			key: t.parentId,
			class: "a_menu__breadcrumbs__item"
		}, [a(e, {
			text: t.label,
			title: t.label,
			tag: "a",
			class: ["a_menu__breadcrumbs__link", this.breadcrumbsLinkClass],
			role: "button",
			tabindex: 0,
			onClick: () => this.goTo({ parentIds: t.parentIds }),
			onKeydown: (e) => this.goToKeydown({
				$event: e,
				parentIds: t.parentIds
			})
		}), a("span", { class: "a_menu__breadcrumbs__item__divider" }, "/")]))] })]), a(n, {
			item: this.item,
			dataProParentChildren: this.dataProParentChildren,
			isLinkInSearchPanel: !0,
			modelSearch: this.modelSearch,
			menuId: this.menuId
		}, this.$slots)])]);
	}
};
//#endregion
export { s as default };
