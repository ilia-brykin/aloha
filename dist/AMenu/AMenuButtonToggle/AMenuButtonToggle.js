import e from "../../AButton/AButton.js";
import t from "./compositionAPI/ToggleAPI.js";
import { h as n } from "vue";
//#region src/AMenu/AMenuButtonToggle/AMenuButtonToggle.js
var r = {
	name: "AMenuButtonToggle",
	props: {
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
		class: {
			type: [String, Object],
			required: !1,
			default: "a_btn a_btn_secondary"
		},
		insideMenu: {
			type: Boolean,
			required: !1
		},
		menuId: {
			type: String,
			required: !0
		},
		onlyMobile: {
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
		}
	},
	setup(e) {
		let { btnToggleTitle: n, isMenuOpen: r, toggleMenuObButton: i } = t(e);
		return {
			btnToggleTitle: n,
			isMenuOpen: r,
			toggleMenuObButton: i
		};
	},
	render() {
		return n(e, {
			id: `${this.menuId}__btn_toggle`,
			class: [
				"a_menu__btn_toggle",
				this.class,
				{
					a_menu__btn_toggle_open: this.isMenuOpen,
					a_menu__btn_toggle_close: !this.isMenuOpen,
					a_menu__btn_toggle_inside_menu: this.insideMenu,
					a_menu__btn_toggle_outside_menu: !this.insideMenu,
					a_menu__btn_toggle_only_mobile: this.onlyMobile
				}
			],
			attributes: {
				"aria-controls": this.menuId,
				"aria-expanded": this.isMenuOpen ? "true" : "false"
			},
			type: "button",
			title: this.btnToggleTitle,
			textScreenReader: this.btnToggleTitle,
			onClick: this.toggleMenuObButton,
			...this.buttonToggleProps
		}, () => [
			n("span", {
				"aria-hidden": !0,
				class: "a_menu__btn_toggle__bar a_menu__btn_toggle__bar_1 a_element__ml_0"
			}),
			n("span", {
				"aria-hidden": !0,
				class: "a_menu__btn_toggle__bar a_menu__btn_toggle__bar_2 a_element__ml_0"
			}),
			n("span", {
				"aria-hidden": !0,
				class: "a_menu__btn_toggle__bar a_menu__btn_toggle__bar_3 a_element__ml_0"
			})
		]);
	}
};
//#endregion
export { r as default };
