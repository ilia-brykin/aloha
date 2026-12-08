import { isBrowser as e } from "../utils/isBrowser.js";
import { getTranslatedText as t } from "../ATranslation/compositionAPI/UtilsAPI.js";
import n from "../ATranslation/ATranslation.js";
import { getPropDefault as r } from "../plugins/AComponentsPlugin.js";
import i from "./compositionAPI/ActiveAPI.js";
import a from "./compositionAPI/ClickAPI.js";
import o from "./compositionAPI/ItemsAPI.js";
import { h as s, nextTick as c, onMounted as l, watch as u } from "vue";
import { find as d } from "lodash-es";
//#region src/AScrollMenu/AScrollMenu.js
var f = {
	name: "AScrollMenu",
	props: {
		ariaLabel: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "ariaLabel",
				defaultValue: "_A_SCROLL_MENU_ARIA_LABEL_"
			})
		},
		container: {
			type: [String, Object],
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "container",
				defaultValue: "#main"
			})
		},
		debounce: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "debounce",
				defaultValue: 100
			})
		},
		isFocusAfterClick: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "isFocusAfterClick",
				defaultValue: !0
			})
		},
		isHashUpdate: {
			type: Boolean,
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "isHashUpdate",
				defaultValue: !0
			})
		},
		items: {
			type: Array,
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "items"
			})
		},
		minItems: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "minItems",
				defaultValue: 2
			})
		},
		modelValue: {
			type: String,
			required: !1,
			default: void 0
		},
		offset: {
			type: Number,
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "offset",
				defaultValue: 0
			})
		},
		scrollBehavior: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "scrollBehavior",
				defaultValue: "smooth"
			}),
			validator: (e) => ["smooth", "auto"].indexOf(e) !== -1
		},
		scrollContainer: {
			type: [String, Object],
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "scrollContainer"
			})
		},
		selector: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "selector",
				defaultValue: "h2, h3"
			})
		},
		selectorDivider: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "selectorDivider"
			})
		},
		title: {
			type: String,
			required: !1,
			default: () => r({
				componentName: "AScrollMenu",
				propName: "title",
				defaultValue: "_A_SCROLL_MENU_TITLE_"
			})
		}
	},
	emits: [
		"click",
		"itemsChange",
		"update:modelValue"
	],
	setup(t, n) {
		let { getElementByItemId: r, itemsLinks: s, itemsLocal: f, refresh: p } = o(t, n), { activeId: m, lock: h } = i(t, n, {
			getElementByItemId: r,
			itemsLocal: s
		}), { onClick: g, scrollTo: _ } = a(t, n, {
			getElementByItemId: r,
			lock: h
		}), v = !1, y = () => {
			if (v || !e() || !f.value.length) return;
			let t = globalThis.location.hash;
			if (!t || t.startsWith("#/")) {
				v = !0;
				return;
			}
			let n = t.slice(1);
			try {
				n = decodeURIComponent(n);
			} catch {}
			v = !0, d(s.value, { id: n }) && c(() => _(n, { isInstant: !0 }));
		};
		return l(y), u(f, y), n.expose({
			activeId: m,
			refresh: p,
			scrollTo: _
		}), {
			activeId: m,
			itemsLinks: s,
			itemsLocal: f,
			onClick: g
		};
	},
	render() {
		return this.itemsLinks.length < this.minItems ? null : s("nav", {
			class: "a_scroll_menu",
			"aria-label": this.ariaLabel ? t({ placeholder: this.ariaLabel }) : void 0
		}, [this.renderTitle(), s("ul", { class: "a_scroll_menu__list" }, this.itemsLocal.map((e) => this.renderItem(e)))]);
	},
	methods: {
		renderTitle() {
			return this.$slots.title ? s("div", { class: "a_scroll_menu__title" }, this.$slots.title({ title: this.title })) : this.title ? s(n, {
				class: "a_scroll_menu__title",
				tag: "p",
				text: this.title,
				"aria-hidden": !0
			}) : "";
		},
		renderItem(e) {
			if (e.divider) return s("li", {
				key: e.id,
				class: "a_scroll_menu__divider",
				role: "separator"
			});
			let t = e.id === this.activeId;
			return s("li", {
				key: e.id,
				class: ["a_scroll_menu__item", `a_scroll_menu__item_level_${e.level}`]
			}, this.$slots.item ? this.$slots.item({
				item: e,
				isActive: t,
				onClick: (t) => this.onClick({
					item: e,
					event: t
				})
			}) : s("a", {
				class: ["a_scroll_menu__link", { a_scroll_menu__link_active: t }],
				href: `#${encodeURIComponent(e.id)}`,
				"aria-current": t ? "location" : void 0,
				onClick: (t) => this.onClick({
					item: e,
					event: t
				})
			}, e.label));
		}
	}
};
//#endregion
export { f as default };
