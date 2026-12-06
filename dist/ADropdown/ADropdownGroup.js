import e from "../ATranslation/ATranslation.js";
import t from "./ADropdownAction/ADropdownAction.js";
import { h as n, resolveComponent as r } from "vue";
//#region src/ADropdown/ADropdownGroup.js
var i = {
	name: "ADropdownGroup",
	props: {
		actions: {
			type: Array,
			required: !0
		},
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		dropdownId: {
			type: String,
			required: !0
		},
		isMenu: {
			type: Boolean,
			required: !1
		},
		levelIndex: {
			type: Number,
			required: !1,
			default: 0
		}
	},
	render() {
		return this.actions.map((i, a) => {
			if (i.__isDropdownGroup) {
				if (!i.groupLabel) return n(r("ADropdownGroup"), {
					key: `group_${this.levelIndex}_${a}`,
					actions: i.children,
					alwaysTranslate: this.alwaysTranslate,
					dropdownId: this.dropdownId,
					isMenu: this.isMenu,
					levelIndex: this.levelIndex + 1
				}, this.$slots);
				let t = `${this.dropdownId}_group_${this.levelIndex}_${a}`;
				return n("li", {
					key: `group_${this.levelIndex}_${a}`,
					class: ["a_dropdown__group", `a_dropdown__group_level_${this.levelIndex}`],
					role: this.isMenu ? "none" : void 0
				}, [n(e, {
					id: t,
					alwaysTranslate: this.alwaysTranslate,
					class: [
						"a_dropdown__group__label",
						"a_dropdown__item_header",
						i.groupClass
					],
					extra: i.groupExtra,
					html: i.groupLabel,
					tag: "div",
					role: this.isMenu ? "presentation" : void 0
				}), n("ul", {
					class: "a_dropdown__group__list",
					role: this.isMenu ? "group" : void 0,
					"aria-labelledby": t
				}, [n(r("ADropdownGroup"), {
					actions: i.children,
					alwaysTranslate: this.alwaysTranslate,
					dropdownId: this.dropdownId,
					isMenu: this.isMenu,
					levelIndex: this.levelIndex + 1
				}, this.$slots)])]);
			}
			return n(t, {
				key: `action_${this.levelIndex}_${a}`,
				action: i,
				alwaysTranslate: this.alwaysTranslate,
				isMenu: this.isMenu
			}, this.$slots);
		});
	}
};
//#endregion
export { i as default };
