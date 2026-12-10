import e from "../AButton/AButton.js";
import t from "../ui/AInput/AInput.js";
import n from "./AMenuButtonToggle/AMenuButtonToggle.js";
import r from "./AMenuPanel/AMenuPanel.js";
import i from "./AMenuSearchPanel/AMenuSearchPanel.js";
import a from "../ATranslation/ATranslation.js";
import o from "../AVerticalScroll/AVerticalScroll.js";
import ee from "./compositionAPI/AMenuBlockerClickAPI.js";
import s from "./compositionAPI/BackdropAPI.js";
import c from "./compositionAPI/CheckRoutesAPI.js";
import l from "./compositionAPI/DataAPI.js";
import u from "./compositionAPI/KeydownAPI.js";
import d from "./compositionAPI/LinkClickAPI.js";
import te from "./compositionAPI/MenuAttributesAPI.js";
import f from "./compositionAPI/PanelMainAPI.js";
import ne from "./compositionAPI/PanelsAPI.js";
import p from "./compositionAPI/PopoverAPI.js";
import m from "./compositionAPI/ResizeAPI.js";
import h from "./compositionAPI/SearchAPI.js";
import g from "./compositionAPI/SearchBtnAPI.js";
import re from "./AMenuButtonToggle/compositionAPI/ToggleAPI.js";
import { Teleport as _, computed as v, h as y, onBeforeUnmount as b, onMounted as x, provide as S, ref as C, toRef as w, watch as T } from "vue";
import { uniqueId as E } from "lodash-es";
// src/AMenu/AMenu.js
var D = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-search\" viewBox=\"0 0 16 16\">\n  <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\"/>\n</svg>", O = {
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
			default: () => E("a_menu_")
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
		let t = w(e, "isLinkTruncated"), n = w(e, "showCountChildren"), r = w(e, "breadcrumbsTruncatedOffset"), i = C(!1), { dataKeyById: a, dataProParent: o } = l(e), { isSearchActive: _, itemsWithSearch: y, modelSearch: E, resetSearch: D, searchInputId: O, styleSearchPanelMain: k, updateModelSearch: A } = h(e, { dataKeyById: a }), { closeAllPanels: j, isSubMenuOpen: M, panelParentsOpen: N, setDefaultMenu: P, togglePanel: F } = ne(e, {
			dataKeyById: a,
			resetSearch: D
		}), { closeMenu: I, isMenuOpen: L, removeBodyClasses: R, toggleMenu: z } = re(e), { isDesktopSubMenuVisibleWhenMenuClosed: B, menuRef: V, removeListenerForKeydownDesktop: H, removeListenerForKeydownMobile: U, setListenerForKeydownDesktop: W, setListenerForKeydownMobile: G } = u(e, {
			closeMenu: I,
			isMenuOpen: L,
			isSubMenuOpen: M,
			panelParentsOpen: N,
			togglePanel: F
		}), { clickOnSearchBtn: K, keydownOnSearchBtn: ie } = g({
			searchInputId: O,
			toggleMenu: z
		}), { attributesMenuClick: q, attributesMobile: J, headerId: Y } = te(e, {
			isMenuOpen: L,
			toggleMenu: z
		}), { destroyEventBusUpdateViewOnResize: ae, initEventBusUpdateViewOnResize: oe, initMenuOpenOrClose: se, isMenuInitialized: ce, isMobileWidth: X } = m(e, {
			removeListenerForKeydownMobile: U,
			toggleMenu: z
		}), { clickMenuLink: le, isMenuLinkClicked: ue } = d(e, {
			closeAllPanels: j,
			isMenuOpen: L,
			isMobileWidth: X,
			resetSearch: D,
			toggleMenu: z
		}), { attributesBlockerClick: de } = ee(e, { closeAllPanels: j }), { activeRoutesIds: Z, checkAllRoutes: Q, currentRoute: fe } = c(e, {
			dataKeyById: a,
			dataProParent: o,
			isMenuLinkClicked: ue,
			isMenuOpen: L,
			panelParentsOpen: N
		}), { destroyPopover: $, startPopper: pe } = p(e, {
			menuRef: V,
			isMenuOpen: L,
			panelParentsOpen: N
		}), { isLeastOnePanelOpenAndMenuClosed: me } = f({
			isMenuOpen: L,
			panelParentsOpen: N
		}), { clickAttributesBackdrop: he, isBackdropVisible: ge } = s(e, {
			isMenuOpen: L,
			isMobileWidth: X,
			toggleMenu: z
		});
		return T(fe, () => {
			Q();
		}, {
			immediate: !0,
			deep: !0
		}), T(L, (e) => {
			ce.value && (D(), j(), e ? ($(), G()) : U());
		}), T(N, () => {
			pe();
		}, { deep: !0 }), T(B, (e) => {
			e ? W() : H();
		}), S("activeRoutesIds", v(() => Z.value)), S("clickMenuLink", le), S("isLinkTruncated", v(() => t.value)), S("isMenuOpen", v(() => L.value)), S("panelParentsOpen", N), S("showCountChildren", v(() => n.value)), S("togglePanel", F), S("breadcrumbsTruncatedOffset", v(() => r.value)), x(() => {
			i.value = !0, se(), oe();
		}), b(() => {
			R(), ae(), $(), H(), U();
		}), {
			activeRoutesIds: Z,
			attributesBlockerClick: de,
			attributesMenuClick: q,
			attributesMobile: J,
			checkAllRoutes: Q,
			clickAttributesBackdrop: he,
			clickOnSearchBtn: K,
			dataKeyById: a,
			dataProParent: o,
			headerId: Y,
			isBackdropVisible: ge,
			isLeastOnePanelOpenAndMenuClosed: me,
			isMenuOpen: L,
			isMobileWidth: X,
			isMounted: i,
			isSearchActive: _,
			isSubMenuOpen: M,
			itemsWithSearch: y,
			keydownOnSearchBtn: ie,
			menuRef: V,
			modelSearch: E,
			panelParentsOpen: N,
			removeBodyClasses: R,
			searchInputId: O,
			setDefaultMenu: P,
			styleSearchPanelMain: k,
			toggleMenu: z,
			togglePanel: F,
			updateModelSearch: A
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
				y(n, {
					buttonToggleProps: this.buttonToggleProps,
					canChangeBodyClass: this.canChangeBodyClass,
					class: this.buttonToggleClass,
					insideMenu: !0,
					menuId: this.menuId,
					selectorClose: this.selectorClose,
					selectorCloseIds: this.selectorCloseIds
				}),
				this.$slots.menuSearch && this.$slots.menuSearch(),
				this.hasSearch && y(t, {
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
				y("div", { class: "a_menu__navbar_top_sub" }, [y(a, {
					id: this.headerId,
					class: "a_menu__navbar_top_sub__text",
					tag: "strong",
					text: "_A_MENU_2_MAIN_MENU_"
				}), this.hasSearch && y(e, {
					role: "button",
					tabindex: 0,
					tag: "a",
					class: "a_menu__navbar_top_sub__search a_menu__link a_menu__link_btn",
					iconLeft: D,
					iconClass: "a_menu__link__icon",
					title: "_A_MENU_2_OPEN_SEARCH_",
					textScreenReader: "_A_MENU_2_OPEN_SEARCH_",
					onClick: this.clickOnSearchBtn,
					onKeydown: this.keydownOnSearchBtn
				})]),
				y(o, {
					class: { a_menu__vertical_scroll_hidden: this.isLeastOnePanelOpenAndMenuClosed },
					disabled: this.isMenuOpen || this.isLeastOnePanelOpenAndMenuClosed
				}, () => [y(r, {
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
				y("div", { class: "a_menu__panels" }, [Object.keys(this.dataProParent.children).map((e, t) => y(r, {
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
			y(i, {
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
export { O as default };
