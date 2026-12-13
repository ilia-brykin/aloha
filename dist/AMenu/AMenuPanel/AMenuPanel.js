import e from "../../ATranslation/ATranslation.js";
import t from "../../ALink/ALink.js";
import n from "../AMenuBreadcrumbs/AMenuBreadcrumbs.js";
import r from "../AMenuPanelGroup/AMenuPanelGroup.js";
import i from "./compositionAPI/GroupAPI.js";
import a from "./compositionAPI/HeaderAPI.js";
import o from "./compositionAPI/IdAPI.js";
import s from "./compositionAPI/LevelAPI.js";
import c from "./compositionAPI/PanelOpenAPI.js";
import { h as l, inject as u, provide as d, toRef as f } from "vue";
//#region src/AMenu/AMenuPanel/AMenuPanel.js
var p = {
	name: "AMenuPanel",
	props: {
		attributesBlockerClick: {
			type: Object,
			required: !0
		},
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
		dataKeyById: {
			type: Object,
			required: !0
		},
		dataProParentChildren: {
			type: Object,
			required: !0
		},
		isBreadcrumbsTruncated: {
			type: Boolean,
			required: !1
		},
		isPanelMain: {
			type: Boolean,
			required: !1
		},
		isSearchActive: {
			type: Boolean,
			required: !0
		},
		keyGroup: {
			type: String,
			required: !0
		},
		keyIcon: {
			type: String,
			required: !0
		},
		menuId: {
			type: String,
			required: !0
		},
		paneIndex: {
			type: [Number, String],
			required: !0
		},
		panelItems: {
			type: Array,
			required: !0
		},
		panelParentsOpen: {
			type: Array,
			required: !0
		},
		parentId: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	setup(e) {
		let t = f(e, "isPanelMain"), { panelId: n } = o(e), { openedLevelIndex: r, styleZIndex: l } = s(e), { isItemsWithoutGroup: p, itemsGroup: m } = i(e), { isChildPanelOpen: h, isPanelOpen: g } = c(e, { openedLevelIndex: r }), _ = u("clickMenuLink"), { isHeaderPanelVisible: v, parentLabel: y, parentTo: b } = a(e, { openedLevelIndex: r });
		return d("isChildPanelOpen", h), d("isPanelMain", t), {
			clickHeaderLink: ({ $event: e } = {}) => {
				_({ ctrlKey: !!(e?.ctrlKey || e?.metaKey) });
			},
			isChildPanelOpen: h,
			isHeaderPanelVisible: v,
			isItemsWithoutGroup: p,
			isPanelOpen: g,
			itemsGroup: m,
			panelId: n,
			parentLabel: y,
			parentTo: b,
			styleZIndex: l
		};
	},
	render() {
		return l("div", {
			id: this.panelId,
			class: ["a_menu__panel", {
				a_menu__panel_main: !this.isSearchActive && this.isPanelMain,
				a_menu__panel_secondary: !this.isPanelMain,
				a_menu__panel_opened: !this.isSearchActive && this.isPanelOpen,
				a_menu__panel_parent: !this.isSearchActive && this.isChildPanelOpen
			}],
			style: this.styleZIndex
		}, [
			!this.isPanelMain && this.isPanelOpen && l(n, {
				breadcrumbsLinkClass: this.breadcrumbsLinkClass,
				breadcrumbsTruncatedDropdownProps: this.breadcrumbsTruncatedDropdownProps,
				dataKeyById: this.dataKeyById,
				isBreadcrumbsTruncated: this.isBreadcrumbsTruncated,
				isPanelMain: this.isPanelMain,
				isSearchActive: this.isSearchActive,
				panelParentsOpen: this.panelParentsOpen
			}),
			this.isHeaderPanelVisible && l("div", { class: "a_menu__panel_header" }, [this.parentTo ? l(t, {
				class: "a_menu__panel_header__text a_menu__panel_header__link",
				html: this.parentLabel,
				to: this.parentTo,
				onClick: this.clickHeaderLink
			}) : l(e, {
				class: "a_menu__panel_header__text",
				html: this.parentLabel,
				tag: "strong"
			})]),
			l("ul", { class: "a_menu__listview" }, [this.isItemsWithoutGroup && l(r, {
				dataProParentChildren: this.dataProParentChildren,
				groupItems: this.itemsGroup.withoutGroup,
				isPanelOpen: this.isPanelOpen,
				keyIcon: this.keyIcon,
				menuId: this.menuId,
				paneIndex: this.paneIndex,
				groupIndex: "00"
			}, this.$slots), Object.keys(this.itemsGroup.withGroup).map((e, t) => l(r, {
				key: e,
				dataProParentChildren: this.dataProParentChildren,
				groupIndex: t,
				groupItems: this.itemsGroup.withGroup[e],
				groupLabel: e,
				isPanelOpen: this.isPanelOpen,
				keyIcon: this.keyIcon,
				menuId: this.menuId,
				paneIndex: this.paneIndex
			}, this.$slots))])
		]);
	}
};
//#endregion
export { p as default };
