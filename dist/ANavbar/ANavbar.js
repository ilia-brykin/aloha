import e from "../compositionAPI/AMobileAPI.js";
import t, { getTranslatedText as n } from "../ATranslation/compositionAPI/UtilsAPI.js";
import { getPropDefault as r } from "../plugins/AComponentsPlugin.js";
import i from "../AElement/AElement.js";
import a from "../ADrawer/ADrawer.js";
import o from "./compositionAPI/OpenAPI.js";
import s from "./compositionAPI/OverflowAPI.js";
import c from "./ANavbarItem.js";
import { computed as l, h as u, provide as d, ref as f, toRef as p } from "vue";
import { uniqueId as m } from "lodash-es";
//#region src/ANavbar/ANavbar.js
var h = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5\"/></svg>", g = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path d=\"M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3\"/></svg>", _ = {
	drawer: "_A_NAVBAR_DRAWER_",
	more: "_A_NAVBAR_MORE_",
	navigation: "_A_NAVBAR_NAVIGATION_",
	submenu: "_A_NAVBAR_SUBMENU_",
	toggle: "_A_NAVBAR_TOGGLE_"
}, v = (e, t, n) => ({
	type: e,
	required: !1,
	default: () => r({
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
			default: () => r({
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
			default: () => r({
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
			default: () => r({
				componentName: "ANavbar",
				propName: "trigger",
				defaultValue: "click"
			}),
			validator: (e) => ["click", "hover"].indexOf(e) !== -1
		}
	},
	emits: ["navigate"],
	setup(r, i) {
		let a = f(void 0), c = f(void 0), u = f(void 0), m = f(!1), { isMobileWidth: h } = e(), v = l(() => !!(r.isMobileMenu && h.value)), y = l(() => !v.value), { replaceText: b } = t(), x = l(() => ({
			..._,
			...r.texts
		})), S = (e, t) => {
			let i = n({
				placeholder: x.value[e],
				extra: t,
				alwaysTranslate: r.alwaysTranslate
			});
			return t ? b({
				text: i,
				object: t
			}) : i;
		}, C = p(r, "id"), w = l(() => `${r.id}_toggle`), T = o(r, { getContainers: () => [a.value, c.value] }), { visibleCount: E } = s(r, {
			isBar: y,
			listRef: u
		}), D = l(() => r.data.slice(0, E.value)), O = l(() => r.data.slice(E.value)), k = l(() => ({
			[r.keyId]: "more",
			[r.keyLabel]: S("more"),
			[r.keyChildren]: O.value,
			icon: g
		}));
		return d("aNavbar", {
			alwaysTranslate: p(r, "alwaysTranslate"),
			isCloseByButtonInvisibleInViewport: p(r, "isCloseByButtonInvisibleInViewport"),
			close: T.close,
			closeLater: T.closeLater,
			extra: p(r, "extra"),
			getParentPath: T.getParentPath,
			isAccordion: v,
			isHover: l(() => r.trigger === "hover"),
			isOpen: T.isOpen,
			keyChildren: p(r, "keyChildren"),
			keyId: p(r, "keyId"),
			keyLabel: p(r, "keyLabel"),
			navId: C,
			onNavigate: (e) => {
				i.emit("navigate", { item: e }), T.closeAll(), m.value = !1;
			},
			open: T.open,
			openLater: T.openLater,
			overflow: p(r, "overflow"),
			slots: i.slots,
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
			navRef: a,
			onFocusout: T.onFocusout,
			onKeydown: (e) => {
				if (e.key !== "Escape" || !T.openPath.value) return;
				let t = T.openPath.value;
				T.close(t), document.getElementById(`${r.id}_button_${t}`)?.focus(), e.preventDefault(), e.stopPropagation();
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
		return e.map((e, t) => u(c, {
			key: `${t}_${e[this.keyId] ?? ""}`,
			item: e,
			level: 0,
			path: String(t)
		}));
	} },
	render() {
		let e = this.label || this.translate("navigation"), t = this.$slots.start && u("div", { class: "a_navbar__start" }, this.$slots.start()), n = this.$slots.end && u("div", { class: "a_navbar__end" }, this.$slots.end());
		return this.isMobile ? u("div", {
			ref: "navRef",
			class: ["a_navbar a_navbar_mobile", { a_navbar_sticky: this.isSticky }]
		}, [
			u(i, {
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
			t,
			this.isEndInDrawer ? null : n,
			this.isDrawerOpen && u(a, {
				close: this.closeDrawer,
				headerText: this.translate("drawer"),
				placement: this.drawerPlacement,
				selectorCloseIds: this.toggleId
			}, { modalBody: () => [u("nav", {
				ref: "drawerNavRef",
				id: this.id,
				"aria-label": e,
				class: "a_navbar__drawer",
				onFocusout: this.onFocusout,
				onKeydown: this.onKeydown
			}, [u("ul", { class: "a_navbar__list a_navbar__list_accordion" }, this.renderItems(this.$props.data))]), this.isEndInDrawer ? n : null] })
		]) : u("nav", {
			ref: "navRef",
			id: this.id,
			"aria-label": e,
			class: [
				"a_navbar",
				`a_navbar_overflow_${this.overflow}`,
				{ a_navbar_sticky: this.isSticky }
			],
			onFocusout: this.onFocusout,
			onKeydown: this.onKeydown
		}, [
			t,
			u("ul", {
				ref: "listRef",
				class: "a_navbar__list"
			}, [...this.renderItems(this.visibleItems), this.hiddenItems.length > 0 && u(c, {
				key: "more",
				isMore: !0,
				item: this.moreItem,
				level: 0,
				path: "more"
			})]),
			n
		]);
	}
};
//#endregion
export { _ as TEXTS_DEFAULT, y as default };
