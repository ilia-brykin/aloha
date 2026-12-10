import e from "../ATranslation/ATranslation.js";
import t from "./compositionAPI/ActiveAPI.js";
import n from "./compositionAPI/ClickAPI.js";
import r from "./compositionAPI/ItemsAPI.js";
import { getTranslatedText as i } from "../ATranslation/compositionAPI/UtilsAPI.js";
import { getPropDefault as a } from "../plugins/AComponentsPlugin.js";
import { isBrowser as o } from "../utils/isBrowser.js";
import { h as s, nextTick as c, onMounted as l, watch as u } from "vue";
import { find as d } from "lodash-es";
// src/AScrollMenu/AScrollMenu.js
var f = {
	name: "AScrollMenu",
	props: {
		ariaLabel: {
			type: String,
			required: !1,
			default: () => a({
				componentName: "AScrollMenu",
				propName: "ariaLabel",
				defaultValue: "_A_SCROLL_MENU_ARIA_LABEL_"
			})
		},
		container: {
			type: [String, Object],
			required: !1,
			default: () => a({
				componentName: "AScrollMenu",
				propName: "container",
				defaultValue: "#main"
			})
		},
		debounce: {
			type: Number,
			required: !1,
			default: () => a({
				componentName: "AScrollMenu",
				propName: "debounce",
				defaultValue: 100
			})
		},
		isFocusAfterClick: {
			type: Boolean,
			required: !1,
			default: () => a({
				componentName: "AScrollMenu",
				propName: "isFocusAfterClick",
				defaultValue: !0
			})
		},
		isHashUpdate: {
			type: Boolean,
			required: !1,
			default: () => a({
				componentName: "AScrollMenu",
				propName: "isHashUpdate",
				defaultValue: !0
			})
		},
		items: {
			type: Array,
			required: !1,
			default: () => a({
				componentName: "AScrollMenu",
				propName: "items"
			})
		},
		minItems: {
			type: Number,
			required: !1,
			default: () => a({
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
			default: () => a({
				componentName: "AScrollMenu",
				propName: "offset",
				defaultValue: 0
			})
		},
		scrollBehavior: {
			type: String,
			required: !1,
			default: () => a({
				componentName: "AScrollMenu",
				propName: "scrollBehavior",
				defaultValue: "smooth"
			}),
			validator: (e) => ["smooth", "auto"].indexOf(e) !== -1
		},
		scrollContainer: {
			type: [String, Object],
			required: !1,
			default: () => a({
				componentName: "AScrollMenu",
				propName: "scrollContainer"
			})
		},
		selector: {
			type: String,
			required: !1,
			default: () => a({
				componentName: "AScrollMenu",
				propName: "selector",
				defaultValue: "h2, h3"
			})
		},
		selectorDivider: {
			type: String,
			required: !1,
			default: () => a({
				componentName: "AScrollMenu",
				propName: "selectorDivider"
			})
		},
		title: {
			type: String,
			required: !1,
			default: () => a({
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
	setup(e, i) {
		let { getElementByItemId: a, itemsLinks: s, itemsLocal: f, refresh: p } = r(e, i), { activeId: m, lock: h } = t(e, i, {
			getElementByItemId: a,
			itemsLocal: s
		}), { onClick: g, scrollTo: _ } = n(e, i, {
			getElementByItemId: a,
			lock: h
		}), v = !1, y = () => {
			if (v || !o() || !f.value.length) return;
			let e = globalThis.location.hash;
			if (!e || e.startsWith("#/")) {
				v = !0;
				return;
			}
			let t = e.slice(1);
			try {
				t = decodeURIComponent(t);
			} catch {}
			v = !0, d(s.value, { id: t }) && c(() => _(t, { isInstant: !0 }));
		};
		return l(y), u(f, y), i.expose({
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
			"aria-label": this.ariaLabel ? i({ placeholder: this.ariaLabel }) : void 0
		}, [this.renderTitle(), s("ul", { class: "a_scroll_menu__list" }, this.itemsLocal.map((e) => this.renderItem(e)))]);
	},
	methods: {
		renderTitle() {
			return this.$slots.title ? s("div", { class: "a_scroll_menu__title" }, this.$slots.title({ title: this.title })) : this.title ? s(e, {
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
export { f as default };
