import { startFloatingPosition as e } from "../compositionAPI/AFloatingAPI.js";
import t from "../AElement/AElement.js";
import { computed as n, h as r, inject as i, nextTick as a, onBeforeUnmount as o, ref as s, watch as c } from "vue";
import { get as l } from "lodash-es";
//#region src/ANavbar/ANavbarItem.js
var u = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/></svg>", d = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708\"/></svg>", f = (e) => e ? Array.from(e.querySelectorAll(":scope > li > .a_navbar__control")).filter((e) => !e.matches(":disabled, a:not([href])")) : [], p = (e) => !!e && getComputedStyle(e).direction === "rtl", m = {
	name: "ANavbarItem",
	props: {
		item: {
			type: Object,
			required: !0
		},
		isMore: {
			type: Boolean,
			required: !1
		},
		level: {
			type: Number,
			required: !0
		},
		path: {
			type: String,
			required: !0
		}
	},
	setup(t) {
		let r = i("aNavbar"), u = s(void 0), d = s(void 0), m, h = n(() => l(t.item, r.keyChildren.value) || []), g = n(() => h.value.length > 0), _ = n(() => !!(t.item.to || t.item.href)), v = n(() => g.value && r.isOpen(t.path)), y = n(() => r.isAccordion.value), b = n(() => l(t.item, r.keyLabel.value)), x = n(() => `${r.navId.value}_button_${t.path}`), S = n(() => `${r.navId.value}_submenu_${t.path}`), C = n(() => {
			let e = (t) => t.some((t) => t.isActive || e(l(t, r.keyChildren.value) || []));
			return e(h.value);
		}), w = () => {
			m?.(), m = void 0;
		}, T = async () => {
			w(), await a();
			let n = u.value, i = d.value;
			if (y.value || !n || !i) return;
			let o = p(n) ? "left-start" : "right-start";
			m = e({
				getFloating: () => d.value,
				getOptions: () => ({
					floatingFlip: { use: !0 },
					floatingOffset: t.level === 0 ? 4 : 0,
					floatingShift: {
						use: !0,
						padding: 8
					},
					placement: t.level === 0 ? "bottom-start" : o,
					strategy: r.overflow.value === "scroll" ? "fixed" : "absolute"
				}),
				getReference: () => u.value,
				isCloseByReferenceHidden: () => r.isCloseByButtonInvisibleInViewport.value,
				onReferenceHidden: ({ isFocusInside: e }) => {
					r.close(t.path), e && document.getElementById(x.value)?.focus({ preventScroll: !0 });
				}
			});
		};
		c(v, (e) => {
			e ? T() : w();
		}), o(w);
		let E = () => {
			a(() => f(d.value)[0]?.focus());
		}, D = () => {
			document.getElementById(`${r.navId.value}_button_${r.getParentPath(t.path)}`)?.focus();
		};
		return {
			buttonId: x,
			children: h,
			hasChildren: g,
			hasLink: _,
			isAccordion: y,
			isActiveParent: C,
			isOpen: v,
			label: b,
			liRef: u,
			navbar: r,
			onKeydown: (e) => {
				if (y.value) return;
				let n = u.value?.parentElement, i = f(n), a = i.indexOf(e.currentTarget), o = p(u.value), s = o ? "ArrowLeft" : "ArrowRight", c = o ? "ArrowRight" : "ArrowLeft", l = t.level === 0, d = (e) => {
					i.length && i[(a + e + i.length) % i.length].focus();
				}, m = !0;
				e.key === "Home" ? i[0]?.focus() : e.key === "End" ? i[i.length - 1]?.focus() : l && e.key === s ? d(1) : l && e.key === c ? d(-1) : l && e.key === "ArrowDown" && g.value ? (r.open(t.path), E()) : !l && e.key === "ArrowDown" ? d(1) : !l && e.key === "ArrowUp" ? d(-1) : !l && e.key === s && g.value ? (r.open(t.path), E()) : !l && e.key === c ? (r.close(r.getParentPath(t.path)), D()) : m = !1, m && (e.preventDefault(), e.stopPropagation());
			},
			onMouseenter: () => {
				r.isHover.value && g.value && !y.value && r.openLater(t.path);
			},
			onMouseleave: () => {
				r.isHover.value && g.value && !y.value && r.closeLater(t.path);
			},
			onToggle: () => {
				r.toggle(t.path);
			},
			submenuId: S,
			submenuRef: d
		};
	},
	methods: { renderContent(e) {
		let t = this.navbar.slots.item;
		return t ? { default: () => t({
			item: this.item,
			level: this.level,
			isOpen: e,
			isMore: this.isMore
		}) } : void 0;
	} },
	render() {
		let e = this.renderContent(this.isOpen), n = e || this.isMore ? void 0 : this.label, i = {
			alwaysTranslate: this.navbar.alwaysTranslate.value,
			extra: this.navbar.extra.value,
			disabled: this.item.disabled,
			iconLeft: this.item.icon
		}, a = this.isAccordion || this.level === 0 ? u : d, o = this.hasLink && r(t, {
			...i,
			class: "a_navbar__link a_navbar__control",
			"aria-current": this.item.isActive ? "page" : void 0,
			href: this.item.href,
			target: this.item.target,
			text: n,
			to: this.item.to,
			type: "link",
			onClick: () => this.navbar.onNavigate(this.item),
			onKeydown: this.onKeydown
		}, e), s = this.hasChildren && r(t, {
			...i,
			id: this.buttonId,
			"aria-controls": this.isOpen ? this.submenuId : void 0,
			"aria-expanded": this.isOpen ? "true" : "false",
			class: ["a_navbar__button", this.hasLink ? "a_navbar__toggle" : "a_navbar__control"],
			iconLeft: this.hasLink ? void 0 : this.item.icon,
			iconRight: a,
			text: this.hasLink ? void 0 : n,
			textScreenReader: this.hasLink ? this.navbar.translate("submenu", { label: this.label }) : this.isMore ? this.navbar.translate("more") : void 0,
			title: this.isMore ? this.navbar.translate("more") : void 0,
			type: "button",
			onClick: this.onToggle,
			onKeydown: this.onKeydown
		}, this.hasLink ? void 0 : e);
		return r("li", {
			ref: "liRef",
			class: [
				"a_navbar__item",
				`a_navbar__item_level_${this.level}`,
				{
					a_navbar__item_top: this.level === 0 && !this.isMore,
					a_navbar__more: this.isMore,
					a_navbar__item_open: this.isOpen,
					a_navbar__item_active: this.item.isActive,
					a_navbar__item_active_parent: this.isActiveParent,
					a_navbar__item_split: this.hasLink && this.hasChildren
				}
			],
			onMouseenter: this.onMouseenter,
			onMouseleave: this.onMouseleave
		}, [
			o || null,
			s || null,
			this.isOpen && r("ul", {
				ref: "submenuRef",
				id: this.submenuId,
				class: ["a_navbar__submenu", {
					a_navbar__submenu_accordion: this.isAccordion,
					a_navbar__submenu_floating: !this.isAccordion
				}]
			}, this.children.map((e, t) => r(m, {
				key: `${t}_${l(e, this.navbar.keyId.value) ?? ""}`,
				item: e,
				level: this.level + 1,
				path: `${this.path}.${t}`
			})))
		]);
	}
};
//#endregion
export { m as default };
