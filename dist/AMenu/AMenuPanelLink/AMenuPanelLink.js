import e from "../../AIcon/AIcon.js";
import t from "../../AButton/AButton.js";
import n from "../../ALink/ALink.js";
import r from "./compositionAPI/ActiveAPI.js";
import i from "./compositionAPI/AttributesAPI.js";
import a from "./compositionAPI/ChildrenAPI.js";
import o from "./compositionAPI/EventsAPI.js";
import s from "./compositionAPI/IdAPI.js";
import c from "./compositionAPI/LabelAPI.js";
import l from "./compositionAPI/LinkAPI.js";
import u from "./compositionAPI/LinkOpenAPI.js";
import d from "./compositionAPI/SlotAPI.js";
import f from "./compositionAPI/SplitAPI.js";
import p from "./compositionAPI/TabindexAPI.js";
import m from "./compositionAPI/TitleAPI.js";
import { h } from "vue";
//#region src/AMenu/AMenuPanelLink/AMenuPanelLink.js
var g = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-right\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708\"/>\n</svg>", _ = {
	name: "AMenuPanelLink",
	inject: ["isPanelMain", "showCountChildren"],
	props: {
		dataProParentChildren: {
			type: Object,
			required: !0
		},
		idsSearchVisible: {
			type: Object,
			required: !1,
			default: void 0
		},
		isLinkInSearchPanel: {
			type: Boolean,
			required: !1
		},
		isPanelOpen: {
			type: Boolean,
			required: !1
		},
		item: {
			type: Object,
			required: !0
		},
		keyIcon: {
			type: String,
			required: !1,
			default: void 0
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
		let { currentSlot: t } = d(e), { isItemLink: n, isLinkDisabled: h, toLocal: g } = l(e), { label: _, labelWithoutFilter: v } = c(e), { icon: y, iconClassLocal: b, id: x } = i(e), { isLinkActive: S } = r(e, { id: x }), { linkId: C, toggleId: w } = s(e, { id: x }), { isLinkOpen: T, isLinkOpenPanelMain: E, isLinkOpenPanelSecondaryMenuClose: D } = u(e, { id: x }), { tabindex: O } = p(e), { countChildren: k } = a(e, { id: x }), { isLinkRendered: A, isSplit: j } = f(e, {
			countChildren: k,
			isItemLink: n
		}), { isTitleHtml: M, titleAttributes: N, titleLocal: P, titleSubmenu: F } = m(e, {
			isLinkRendered: A,
			isLinkOpenPanelMain: E,
			isLinkOpenPanelSecondaryMenuClose: D,
			labelWithoutFilter: v
		}), { clickLink: I, onKeydown: L, openSubMenu: R } = o(e, { id: x });
		return {
			clickLink: I,
			countChildren: k,
			currentSlot: t,
			icon: y,
			iconClassLocal: b,
			isItemLink: n,
			isLinkActive: S,
			isLinkDisabled: h,
			isLinkOpen: T,
			isLinkRendered: A,
			isSplit: j,
			isTitleHtml: M,
			label: _,
			labelWithoutFilter: v,
			linkId: C,
			onKeydown: L,
			openSubMenu: R,
			tabindex: O,
			titleAttributes: N,
			titleLocal: P,
			titleSubmenu: F,
			toggleId: w,
			toLocal: g
		};
	},
	methods: {
		renderCounter() {
			return h("span", { class: "a_menu__link__counter a_element__ml_0" }, [this.showCountChildren && h("span", { "aria-hidden": !0 }, this.countChildren), h(e, {
				class: "a_menu__link__counter__icon",
				icon: g
			})]);
		},
		renderLink() {
			return h(n, {
				id: this.linkId,
				class: [
					"a_menu__link a_menu__link__text_truncated",
					this.item.class,
					{
						a_menu__link_disabled: this.isLinkDisabled,
						a_menu__link_active: this.isLinkActive,
						a_menu__link_panel_main: this.isPanelMain
					}
				],
				html: this.label,
				iconClass: this.iconClassLocal,
				iconLeft: this.icon,
				isTitleHtml: this.isTitleHtml,
				tabindex: this.tabindex,
				textAriaHidden: !0,
				textClass: "a_menu__link__text a_element__ml_0",
				textScreenReader: this.titleLocal,
				title: this.titleLocal,
				titleAttributes: this.titleAttributes,
				titlePlacement: "right",
				to: this.toLocal,
				onClick: this.clickLink
			});
		},
		renderToggle() {
			return h(t, {
				id: this.toggleId,
				class: ["a_menu__link a_menu__link_btn a_menu__link_toggle", { a_menu__link_open: this.isLinkOpen }],
				role: "button",
				tabindex: this.tabindex,
				tag: "a",
				textScreenReader: this.titleSubmenu,
				title: this.titleSubmenu,
				titlePlacement: "right",
				onClick: this.openSubMenu,
				onKeydown: this.onKeydown
			}, () => [this.renderCounter()]);
		}
	},
	render() {
		return h("li", { class: ["a_menu__listitem", { a_menu__listitem_split: this.isSplit }] }, [this.isLinkInSearchPanel && h("span", {
			class: "a_menu__breadcrumbs__item__divider",
			"aria-hidden": !0
		}, "/"), this.currentSlot && this.$slots[this.currentSlot] ? this.$slots[this.currentSlot]({
			id: this.linkId,
			item: this.item,
			clickLink: this.clickLink,
			countChildren: this.countChildren,
			isLinkActive: this.isLinkActive,
			isLinkOpen: this.isLinkOpen,
			isPanelOpen: this.isPanelOpen,
			isPanelMain: this.isPanelMain,
			isSplit: this.isSplit,
			label: this.label,
			labelWithoutFilter: this.labelWithoutFilter,
			onKeydown: this.onKeydown,
			openSubMenu: this.openSubMenu,
			tabindex: this.tabindex
		}) : this.isSplit ? [this.renderLink(), this.renderToggle()] : this.isLinkRendered ? this.renderLink() : h(t, {
			id: this.linkId,
			class: [
				"a_menu__link a_menu__link_btn a_menu__link__text_truncated",
				this.item.class,
				{
					a_menu__link_open: this.isLinkOpen,
					a_menu__link_active: this.isLinkActive,
					a_menu__link_panel_main: this.isPanelMain
				}
			],
			html: this.label,
			iconClass: this.iconClassLocal,
			iconLeft: this.icon,
			isTitleHtml: this.isTitleHtml,
			role: "button",
			tabindex: this.tabindex,
			tag: "a",
			textAriaHidden: !0,
			textClass: "a_menu__link__text a_element__ml_0",
			textScreenReader: this.titleLocal,
			title: this.titleLocal,
			titleAttributes: this.titleAttributes,
			titlePlacement: "right",
			onClick: this.openSubMenu,
			onKeydown: this.onKeydown
		}, () => [this.renderCounter()])]);
	}
};
//#endregion
export { _ as default };
