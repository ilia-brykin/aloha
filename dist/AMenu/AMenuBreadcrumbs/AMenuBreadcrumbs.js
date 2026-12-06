import e from "../../ATranslation/ATranslation.js";
import t from "../../directives/AOnHooks.js";
import n from "../../AButton/AButton.js";
import r from "../../ALink/ALink.js";
import i from "../../ADropdown/ADropdown.js";
import a from "./compositionAPI/EventsAPI.js";
import o from "./compositionAPI/ItemsAPI.js";
import s from "./compositionAPI/RenderTruncatedAPI.js";
import { h as c, inject as l, withDirectives as u } from "vue";
//#region src/AMenu/AMenuBreadcrumbs/AMenuBreadcrumbs.js
var d = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-three-dots\" viewBox=\"0 0 16 16\">\n  <path d=\"M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3\"/>\n</svg>", f = {
	name: "AMenuBreadcrumbs",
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
		isBreadcrumbsTruncated: {
			type: Boolean,
			required: !0
		},
		isSearchActive: {
			type: Boolean,
			required: !0
		},
		isPanelMain: {
			type: Boolean,
			required: !1
		},
		dataKeyById: {
			type: Object,
			required: !0
		},
		panelParentsOpen: {
			type: Array,
			required: !0
		}
	},
	setup(e) {
		let t = l("breadcrumbsTruncatedOffset"), n = l("clickMenuLink"), { breadcrumbsItems: r } = o(e), { goBack: i, goBackKeydown: c } = a(), { breadcrumbsItemsDropdown: u, breadcrumbsItemsTruncated: d, isRenderedAll: f, renderItem: p, renderParent: m } = s({
			breadcrumbsItems: r,
			breadcrumbsTruncatedOffset: t
		});
		return {
			breadcrumbsItems: r,
			clickPageLink: ({ $event: e } = {}) => {
				n({ ctrlKey: !!(e?.ctrlKey || e?.metaKey) });
			},
			breadcrumbsItemsDropdown: u,
			breadcrumbsItemsTruncated: d,
			goBack: i,
			goBackKeydown: c,
			isRenderedAll: f,
			renderItem: p,
			renderParent: m
		};
	},
	methods: { renderItemLink(e) {
		return e.panelParentId ? c(n, {
			class: ["a_menu__breadcrumbs__link", this.breadcrumbsLinkClass],
			role: "button",
			tabindex: 0,
			tag: "a",
			text: e.label,
			title: e.label,
			onClick: () => this.goBack({ parentId: e.panelParentId }),
			onKeydown: (t) => this.goBackKeydown({
				$event: t,
				parentId: e.panelParentId
			})
		}) : e.to ? c(r, {
			class: ["a_menu__breadcrumbs__link a_menu__breadcrumbs__link_page", this.breadcrumbsLinkClass],
			text: e.label,
			title: e.label,
			to: e.to,
			onClick: this.clickPageLink
		}) : c(n, {
			class: "a_menu__breadcrumbs__link",
			tag: "strong",
			text: e.label,
			title: e.label
		});
	} },
	render() {
		if (this.isSearchActive || this.isPanelMain) return null;
		if (this.isBreadcrumbsTruncated) return c(e, {
			"aria-label": "_A_MENU_2_BREADCRUMB_",
			class: "a_menu__breadcrumb a_menu__breadcrumb_secondary",
			tag: "nav"
		}, () => [u(c("ul", { class: ["a_menu__breadcrumb__ul a_menu__breadcrumb__ul_truncated"] }, [this.breadcrumbsItemsDropdown.length > 0 ? c("li", { class: "a_menu__breadcrumbs__item" }, [c(i, {
			buttonClass: "a_btn a_btn_secondary a_btn_small a_menu__breadcrumb__ul_truncated__btn",
			buttonIconLeft: d,
			buttonTextScreenReader: "_A_MENU_2_BREADCRUMB_SHOW_BTN_",
			buttonTitle: "_A_MENU_2_BREADCRUMB_SHOW_BTN_",
			dropdownClass: "a_menu__breadcrumb__ul_truncated__dropdown",
			hasCaret: !1,
			inBody: !0,
			...this.breadcrumbsTruncatedDropdownProps
		}, { dropdown: () => [this.breadcrumbsItemsDropdown.map((e) => c("li", {
			key: e.panelParentId,
			class: "a_menu__breadcrumbs__item"
		}, [this.renderItemLink(e), c("span", { class: "a_menu__breadcrumbs__item__divider" }, "/")]))] })]) : "", this.breadcrumbsItemsTruncated.map((e) => u(c("li", {
			key: e.panelParentId,
			class: "a_menu__breadcrumbs__item"
		}, [!e.isFirst && c("span", { class: "a_menu__breadcrumbs__item__divider" }, "/"), this.renderItemLink(e)]), [[t, { mounted: this.renderItem }]]))]), [[t, { mounted: this.renderParent }]])]);
		if (!this.isBreadcrumbsTruncated) return c(e, {
			"aria-label": "_A_MENU_2_BREADCRUMB_",
			class: "a_menu__breadcrumb a_menu__breadcrumb_secondary",
			tag: "nav"
		}, () => [c("ul", { class: ["a_menu__breadcrumb__ul"] }, [this.breadcrumbsItems.map((e) => c("li", {
			key: e.panelParentId,
			class: "a_menu__breadcrumbs__item"
		}, [!e.isFirst && c("span", { class: "a_menu__breadcrumbs__item__divider" }, "/"), this.renderItemLink(e)]))])]);
	}
};
//#endregion
export { f as default };
