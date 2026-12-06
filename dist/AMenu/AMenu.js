import e from "../ATranslation/ATranslation.js";
import t from "../AButton/AButton.js";
import n from "../ui/AInput/AInput.js";
import r from "./AMenuButtonToggle/compositionAPI/ToggleAPI.js";
import i from "./AMenuButtonToggle/AMenuButtonToggle.js";
import a from "./AMenuPanel/AMenuPanel.js";
import o from "./AMenuSearchPanel/AMenuSearchPanel.js";
import s from "../AVerticalScroll/AVerticalScroll.js";
import ee from "./compositionAPI/AMenuBlockerClickAPI.js";
import te from "./compositionAPI/BackdropAPI.js";
import c from "./compositionAPI/CheckRoutesAPI.js";
import l from "./compositionAPI/DataAPI.js";
import u from "./compositionAPI/KeydownAPI.js";
import d from "./compositionAPI/LinkClickAPI.js";
import f from "./compositionAPI/MenuAttributesAPI.js";
import p from "./compositionAPI/PanelMainAPI.js";
import m from "./compositionAPI/PanelsAPI.js";
import ne from "./compositionAPI/PopoverAPI.js";
import re from "./compositionAPI/ResizeAPI.js";
import h from "./compositionAPI/SearchAPI.js";
import g from "./compositionAPI/SearchBtnAPI.js";
import { Teleport as _, computed as v, h as y, onBeforeUnmount as b, onMounted as x, provide as S, ref as ie, toRef as C, watch as w } from "vue";
import { uniqueId as T } from "lodash-es";
//#region src/AMenu/AMenu.js
var E = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-search\" viewBox=\"0 0 16 16\">\n  <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\"/>\n</svg>", D = {
	name: "AMenu",
	provide() {
		return { keySlot: v(() => this.keySlot) };
	},
	props: {
		breadcrumbsLinkClass: {
			type: [String, Object],
			required: !1,
			default: "a_btn a_btn_link"
		},
		breadcrumbsTruncatedDropdownProps: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		breadcrumbsTruncatedOffset: {
			type: Number,
			required: !1,
			default: () => 54
		},
		buttonToggleClass: {
			type: [String, Object],
			required: !1,
			default: "a_btn a_btn_transparent_secondary a_btn_small"
		},
		buttonToggleProps: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		canChangeBodyClass: {
			type: Boolean,
			required: !1,
			default: !0
		},
		compareUrlCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		data: {
			type: Array,
			required: !1,
			default: () => []
		},
		hasSearch: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isBackdropMobileClickable: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isBlockerClickable: {
			type: Boolean,
			required: !1
		},
		isBodyFocusAfterClick: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isBreadcrumbsTruncated: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isInline: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isLinkTruncated: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isMenuOpenInitial: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isSearchBreadcrumbsTruncated: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isTranslated: {
			type: Boolean,
			required: !1
		},
		keyChildren: {
			type: String,
			required: !1,
			default: void 0
		},
		keyGroup: {
			type: String,
			required: !1,
			default: "group"
		},
		keyIcon: {
			type: String,
			required: !1,
			default: "icon"
		},
		keyId: {
			type: String,
			required: !1,
			default: "id"
		},
		keyLabel: {
			type: String,
			required: !1,
			default: "label"
		},
		keyLabelCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		keyParent: {
			type: String,
			required: !1,
			default: "parent"
		},
		keySlot: {
			type: String,
			required: !1,
			default: void 0
		},
		menuId: {
			type: String,
			required: !1,
			default: () => T("a_menu_")
		},
		onlyMobile: {
			type: Boolean,
			required: !1,
			default: !1
		},
		searchInDom: {
			type: Boolean,
			required: !1,
			default: !1
		},
		selectorClose: {
			type: [String, Array],
			required: !1,
			default: void 0
		},
		selectorCloseIds: {
			type: [String, Array],
			required: !1,
			default: void 0
		},
		showCountChildren: {
			type: Boolean,
			required: !1,
			default: !0
		},
		useBackdropMobile: {
			type: Boolean,
			required: !1,
			default: !0
		},
		useEscapeForMobile: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	setup(e) {
		let t = C(e, "isLinkTruncated"), n = C(e, "showCountChildren"), i = C(e, "breadcrumbsTruncatedOffset"), a = ie(!1), { dataKeyById: o, dataProParent: s } = l(e), { isSearchActive: _, itemsWithSearch: y, modelSearch: T, resetSearch: E, searchInputId: D, styleSearchPanelMain: O, updateModelSearch: k } = h(e, { dataKeyById: o }), { closeAllPanels: A, isSubMenuOpen: j, panelParentsOpen: M, setDefaultMenu: N, togglePanel: P } = m(e, {
			dataKeyById: o,
			resetSearch: E
		}), { closeMenu: F, isMenuOpen: I, removeBodyClasses: L, toggleMenu: R } = r(e), { isDesktopSubMenuVisibleWhenMenuClosed: z, menuRef: B, removeListenerForKeydownDesktop: V, removeListenerForKeydownMobile: H, setListenerForKeydownDesktop: U, setListenerForKeydownMobile: W } = u(e, {
			closeMenu: F,
			isMenuOpen: I,
			isSubMenuOpen: j,
			panelParentsOpen: M,
			togglePanel: P
		}), { clickOnSearchBtn: G, keydownOnSearchBtn: ae } = g({
			searchInputId: D,
			toggleMenu: R
		}), { attributesMenuClick: K, attributesMobile: q, headerId: J } = f(e, {
			isMenuOpen: I,
			toggleMenu: R
		}), { destroyEventBusUpdateViewOnResize: oe, initEventBusUpdateViewOnResize: se, initMenuOpenOrClose: ce, isMenuInitialized: le, isMobileWidth: Y } = re(e, {
			removeListenerForKeydownMobile: H,
			toggleMenu: R
		}), { clickMenuLink: ue, isMenuLinkClicked: X } = d(e, {
			closeAllPanels: A,
			isMenuOpen: I,
			isMobileWidth: Y,
			resetSearch: E,
			toggleMenu: R
		}), { attributesBlockerClick: de } = ee(e, { closeAllPanels: A }), { activeRoutesIds: Z, checkAllRoutes: Q, currentRoute: fe } = c(e, {
			dataKeyById: o,
			dataProParent: s,
			isMenuLinkClicked: X,
			isMenuOpen: I,
			panelParentsOpen: M
		}), { destroyPopover: $, startPopper: pe } = ne(e, {
			menuRef: B,
			isMenuOpen: I,
			panelParentsOpen: M
		}), { isLeastOnePanelOpenAndMenuClosed: me } = p({
			isMenuOpen: I,
			panelParentsOpen: M
		}), { clickAttributesBackdrop: he, isBackdropVisible: ge } = te(e, {
			isMenuOpen: I,
			isMobileWidth: Y,
			toggleMenu: R
		});
		return w(fe, () => {
			Q();
		}, {
			immediate: !0,
			deep: !0
		}), w(I, (e) => {
			le.value && (E(), A(), e ? ($(), W()) : H());
		}), w(M, () => {
			pe();
		}, { deep: !0 }), w(z, (e) => {
			e ? U() : V();
		}), S("activeRoutesIds", v(() => Z.value)), S("clickMenuLink", ue), S("isLinkTruncated", v(() => t.value)), S("isMenuOpen", v(() => I.value)), S("panelParentsOpen", M), S("showCountChildren", v(() => n.value)), S("togglePanel", P), S("breadcrumbsTruncatedOffset", v(() => i.value)), x(() => {
			a.value = !0, ce(), se();
		}), b(() => {
			L(), oe(), $(), V(), H();
		}), {
			activeRoutesIds: Z,
			attributesBlockerClick: de,
			attributesMenuClick: K,
			attributesMobile: q,
			checkAllRoutes: Q,
			clickAttributesBackdrop: he,
			clickOnSearchBtn: G,
			dataKeyById: o,
			dataProParent: s,
			headerId: J,
			isBackdropVisible: ge,
			isLeastOnePanelOpenAndMenuClosed: me,
			isMenuOpen: I,
			isMobileWidth: Y,
			isMounted: a,
			isSearchActive: _,
			isSubMenuOpen: j,
			itemsWithSearch: y,
			keydownOnSearchBtn: ae,
			menuRef: B,
			modelSearch: T,
			panelParentsOpen: M,
			removeBodyClasses: L,
			searchInputId: D,
			setDefaultMenu: N,
			styleSearchPanelMain: O,
			toggleMenu: R,
			togglePanel: P,
			updateModelSearch: k
		};
	},
	render() {
		return this.isMounted ? y("nav", {
			ref: "menuRef",
			id: this.menuId,
			"aria-labelledby": this.headerId,
			class: ["a_menu", {
				a_menu_inline: this.isInline,
				a_menu_sub_open: this.isSubMenuOpen,
				a_menu_open: this.isMenuOpen,
				a_menu_close: !this.isMenuOpen,
				a_menu_only_mobile: this.onlyMobile,
				a_menu_mobile: this.isMobileWidth || this.onlyMobile
			}],
			...this.attributesMobile,
			...this.attributesMenuClick
		}, [
			y("div", { class: "a_menu__navbar_top" }, [
				y(i, {
					buttonToggleProps: this.buttonToggleProps,
					canChangeBodyClass: this.canChangeBodyClass,
					class: this.buttonToggleClass,
					insideMenu: !0,
					menuId: this.menuId,
					selectorClose: this.selectorClose,
					selectorCloseIds: this.selectorCloseIds
				}),
				this.$slots.menuSearch && this.$slots.menuSearch(),
				this.hasSearch && y(n, {
					id: this.searchInputId,
					class: "a_menu__navbar_top__search",
					modelValue: this.modelSearch,
					label: "_A_MENU_2_SEARCH_",
					"onUpdate:modelValue": this.updateModelSearch
				})
			]),
			y("div", {
				class: "a_menu__panels__main",
				style: this.styleSearchPanelMain
			}, [
				y("div", { class: "a_menu__navbar_top_sub" }, [y(e, {
					id: this.headerId,
					class: "a_menu__navbar_top_sub__text",
					tag: "strong",
					text: "_A_MENU_2_MAIN_MENU_"
				}), this.hasSearch && y(t, {
					role: "button",
					tabindex: 0,
					tag: "a",
					class: "a_menu__navbar_top_sub__search a_menu__link a_menu__link_btn",
					iconLeft: E,
					iconClass: "a_menu__link__icon",
					title: "_A_MENU_2_OPEN_SEARCH_",
					textScreenReader: "_A_MENU_2_OPEN_SEARCH_",
					onClick: this.clickOnSearchBtn,
					onKeydown: this.keydownOnSearchBtn
				})]),
				y(s, {
					class: { a_menu__vertical_scroll_hidden: this.isLeastOnePanelOpenAndMenuClosed },
					disabled: this.isMenuOpen || this.isLeastOnePanelOpenAndMenuClosed
				}, () => [y(a, {
					attributesBlockerClick: this.attributesBlockerClick,
					dataKeyById: this.dataKeyById,
					dataProParentChildren: this.dataProParent.children,
					isBreadcrumbsTruncated: this.isBreadcrumbsTruncated,
					isPanelMain: !0,
					isSearchActive: this.isSearchActive,
					keyGroup: this.keyGroup,
					keyIcon: this.keyIcon,
					menuId: this.menuId,
					paneIndex: "00",
					panelItems: this.dataProParent.main,
					panelParentsOpen: this.panelParentsOpen
				}, this.$slots)]),
				y("div", { class: "a_menu__panels" }, [Object.keys(this.dataProParent.children).map((e, t) => y(a, {
					key: e,
					attributesBlockerClick: {},
					breadcrumbsLinkClass: this.breadcrumbsLinkClass,
					breadcrumbsTruncatedDropdownProps: this.breadcrumbsTruncatedDropdownProps,
					dataKeyById: this.dataKeyById,
					dataProParentChildren: this.dataProParent.children,
					isBreadcrumbsTruncated: this.isBreadcrumbsTruncated,
					isSearchActive: this.isSearchActive,
					keyGroup: this.keyGroup,
					keyIcon: this.keyIcon,
					menuId: this.menuId,
					paneIndex: t,
					panelItems: this.dataProParent.children[e],
					panelParentsOpen: this.panelParentsOpen,
					parentId: e
				}, this.$slots))])
			]),
			y(o, {
				breadcrumbsLinkClass: this.breadcrumbsLinkClass,
				breadcrumbsTruncatedDropdownProps: this.breadcrumbsTruncatedDropdownProps,
				dataProParentChildren: this.dataProParent.children,
				isSearchActive: this.isSearchActive,
				isSearchBreadcrumbsTruncated: this.isSearchBreadcrumbsTruncated,
				itemsWithSearch: this.itemsWithSearch,
				menuId: this.menuId,
				modelSearch: this.modelSearch
			}, this.$slots),
			this.isBackdropVisible ? y(_, { to: "body" }, [y("div", {
				class: "a_menu__backdrop a_backdrop a_backdrop_fade",
				"aria-hidden": !0,
				...this.clickAttributesBackdrop
			})]) : ""
		]) : null;
	}
};
//#endregion
export { D as default };
