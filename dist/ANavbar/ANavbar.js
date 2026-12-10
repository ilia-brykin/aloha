import e from "../ADrawer/ADrawer.js";
import t from "../AElement/AElement.js";
import n from "../compositionAPI/AMobileAPI.js";
import r from "./compositionAPI/OpenAPI.js";
import i from "./compositionAPI/OverflowAPI.js";
import a, { getTranslatedText as o } from "../ATranslation/compositionAPI/UtilsAPI.js";
import s from "./ANavbarItem.js";
import { getPropDefault as c } from "../plugins/AComponentsPlugin.js";
import { computed as l, h as u, provide as d, ref as f, toRef as p } from "vue";
import { uniqueId as m } from "lodash-es";
// src/ANavbar/ANavbar.js
var h = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5\"/></svg>", g = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path d=\"M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3\"/></svg>", _ = {
	drawer: "_A_NAVBAR_DRAWER_",
	more: "_A_NAVBAR_MORE_",
	navigation: "_A_NAVBAR_NAVIGATION_",
	submenu: "_A_NAVBAR_SUBMENU_",
	toggle: "_A_NAVBAR_TOGGLE_"
}, v = (e, t, n) => ({
	type: e,
	required: !1,
	default: () => c({
		componentName: "ANavbar",
		propName: t,
		defaultValue: n
	})
}), y = {
	name: "ANavbar",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		closeDelay: v(Number, "closeDelay", 200),
		data: {
			type: Array,
			required: !1,
			default: () => []
		},
		drawerPlacement: {
			type: String,
			required: !1,
			default: () => c({
				componentName: "ANavbar",
				propName: "drawerPlacement",
				defaultValue: "left"
			}),
			validator: (e) => ["left", "right"].indexOf(e) !== -1
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !1,
			default: () => m("a_navbar_")
		},
		isEndInDrawer: v(Boolean, "isEndInDrawer", !1),
		isMobileMenu: v(Boolean, "isMobileMenu", !0),
		isCloseByButtonInvisibleInViewport: v(Boolean, "isCloseByButtonInvisibleInViewport", !0),
		isSticky: v(Boolean, "isSticky", !1),
		keyChildren: {
			type: String,
			required: !1,
			default: "children"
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
		label: {
			type: String,
			required: !1,
			default: void 0
		},
		openDelay: v(Number, "openDelay", 100),
		overflow: {
			type: String,
			required: !1,
			default: () => c({
				componentName: "ANavbar",
				propName: "overflow",
				defaultValue: "more"
			}),
			validator: (e) => [
				"more",
				"wrap",
				"scroll"
			].indexOf(e) !== -1
		},
		texts: v(Object, "texts", {}),
		trigger: {
			type: String,
			required: !1,
			default: () => c({
				componentName: "ANavbar",
				propName: "trigger",
				defaultValue: "click"
			}),
			validator: (e) => ["click", "hover"].indexOf(e) !== -1
		}
	},
	emits: ["navigate"],
	setup(e, t) {
		let s = f(void 0), c = f(void 0), u = f(void 0), m = f(!1), { isMobileWidth: h } = n(), v = l(() => !!(e.isMobileMenu && h.value)), y = l(() => !v.value), { replaceText: b } = a(), x = l(() => ({
			..._,
			...e.texts
		})), S = (t, n) => {
			let r = o({
				placeholder: x.value[t],
				extra: n,
				alwaysTranslate: e.alwaysTranslate
			});
			return n ? b({
				text: r,
				object: n
			}) : r;
		}, C = p(e, "id"), w = l(() => `${e.id}_toggle`), T = r(e, { getContainers: () => [s.value, c.value] }), { visibleCount: E } = i(e, {
			isBar: y,
			listRef: u
		}), D = l(() => e.data.slice(0, E.value)), O = l(() => e.data.slice(E.value)), k = l(() => ({
			[e.keyId]: "more",
			[e.keyLabel]: S("more"),
			[e.keyChildren]: O.value,
			icon: g
		}));
		return d("aNavbar", {
			alwaysTranslate: p(e, "alwaysTranslate"),
			isCloseByButtonInvisibleInViewport: p(e, "isCloseByButtonInvisibleInViewport"),
			close: T.close,
			closeLater: T.closeLater,
			extra: p(e, "extra"),
			getParentPath: T.getParentPath,
			isAccordion: v,
			isHover: l(() => e.trigger === "hover"),
			isOpen: T.isOpen,
			keyChildren: p(e, "keyChildren"),
			keyId: p(e, "keyId"),
			keyLabel: p(e, "keyLabel"),
			navId: C,
			onNavigate: (e) => {
				t.emit("navigate", { item: e }), T.closeAll(), m.value = !1;
			},
			open: T.open,
			openLater: T.openLater,
			overflow: p(e, "overflow"),
			slots: t.slots,
			toggle: T.toggle,
			translate: S
		}), {
			closeDrawer: () => {
				m.value = !1, T.closeAll();
			},
			drawerNavRef: c,
			hiddenItems: O,
			isDrawerOpen: m,
			isMobile: v,
			listRef: u,
			moreItem: k,
			navRef: s,
			onFocusout: T.onFocusout,
			onKeydown: (t) => {
				if (t.key !== "Escape" || !T.openPath.value) return;
				let n = T.openPath.value;
				T.close(n), document.getElementById(`${e.id}_button_${n}`)?.focus(), t.preventDefault(), t.stopPropagation();
			},
			openDrawer: () => {
				m.value = !0;
			},
			toggleId: w,
			translate: S,
			visibleItems: D
		};
	},
	methods: { renderItems(e) {
		return e.map((e, t) => u(s, {
			key: `${t}_${e[this.keyId] ?? ""}`,
			item: e,
			level: 0,
			path: String(t)
		}));
	} },
	render() {
		let n = this.label || this.translate("navigation"), r = this.$slots.start && u("div", { class: "a_navbar__start" }, this.$slots.start()), i = this.$slots.end && u("div", { class: "a_navbar__end" }, this.$slots.end());
		return this.isMobile ? u("div", {
			ref: "navRef",
			class: ["a_navbar a_navbar_mobile", { a_navbar_sticky: this.isSticky }]
		}, [
			u(t, {
				id: this.toggleId,
				alwaysTranslate: this.alwaysTranslate,
				"aria-expanded": this.isDrawerOpen ? "true" : "false",
				class: "a_btn a_btn_transparent_dark a_navbar__toggle_mobile",
				iconLeft: h,
				textScreenReader: this.translate("toggle"),
				title: this.translate("toggle"),
				type: "button",
				onClick: this.openDrawer
			}),
			r,
			this.isEndInDrawer ? null : i,
			this.isDrawerOpen && u(e, {
				close: this.closeDrawer,
				headerText: this.translate("drawer"),
				placement: this.drawerPlacement,
				selectorCloseIds: this.toggleId
			}, { modalBody: () => [u("nav", {
				ref: "drawerNavRef",
				id: this.id,
				"aria-label": n,
				class: "a_navbar__drawer",
				onFocusout: this.onFocusout,
				onKeydown: this.onKeydown
			}, [u("ul", { class: "a_navbar__list a_navbar__list_accordion" }, this.renderItems(this.$props.data))]), this.isEndInDrawer ? i : null] })
		]) : u("nav", {
			ref: "navRef",
			id: this.id,
			"aria-label": n,
			class: [
				"a_navbar",
				`a_navbar_overflow_${this.overflow}`,
				{ a_navbar_sticky: this.isSticky }
			],
			onFocusout: this.onFocusout,
			onKeydown: this.onKeydown
		}, [
			r,
			u("ul", {
				ref: "listRef",
				class: "a_navbar__list"
			}, [...this.renderItems(this.visibleItems), this.hiddenItems.length > 0 && u(s, {
				key: "more",
				isMore: !0,
				item: this.moreItem,
				level: 0,
				path: "more"
			})]),
			i
		]);
	}
};
export { _ as TEXTS_DEFAULT, y as default };
