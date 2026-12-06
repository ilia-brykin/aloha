import e from "../AMenuPanelLink/AMenuPanelLink.js";
import t from "./compositionAPI/GroupItemsAPI.js";
import n from "./compositionAPI/LabelIdAPI.js";
import { h as r } from "vue";
//#region src/AMenu/AMenuPanelGroup/AMenuPanelGroup.js
var i = {
	name: "AMenuPanelGroup",
	props: {
		dataProParentChildren: {
			type: Object,
			required: !0
		},
		groupIndex: {
			type: [Number, String],
			required: !0
		},
		groupItems: {
			type: Array,
			required: !0
		},
		groupLabel: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		isPanelOpen: {
			type: Boolean,
			required: !1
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
		}
	},
	setup(e) {
		let { hasItems: r } = t(e), { ariaLabelledbyObj: i, labelId: a } = n(e);
		return {
			ariaLabelledbyObj: i,
			hasItems: r,
			labelId: a
		};
	},
	render() {
		return this.hasItems ? this.groupLabel ? r("li", { ...this.ariaLabelledbyObj }, [r("div", {
			id: this.labelId,
			class: "a_menu__list_header"
		}, this.groupLabel), r("ul", { class: "a_menu__listview" }, [this.groupItems.map((t, n) => r(e, {
			key: n,
			item: t,
			dataProParentChildren: this.dataProParentChildren,
			isPanelOpen: this.isPanelOpen,
			keyIcon: this.keyIcon,
			menuId: this.menuId
		}, this.$slots))])]) : this.groupItems.map((t, n) => r(e, {
			key: n,
			item: t,
			dataProParentChildren: this.dataProParentChildren,
			isPanelOpen: this.isPanelOpen,
			keyIcon: this.keyIcon,
			menuId: this.menuId
		}, this.$slots)) : null;
	}
};
//#endregion
export { i as default };
