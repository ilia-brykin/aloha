import { isReferenceHidden as e } from "../utils/isReferenceHidden.js";
import t from "../AElement/AElement.js";
import { computed as n, h as r, inject as i, nextTick as a, onBeforeUnmount as o, ref as s, watch as c } from "vue";
import { get as l } from "lodash-es";
import { autoUpdate as u, computePosition as d, flip as f, offset as p, shift as m } from "@floating-ui/vue";
//#region src/ANavbar/ANavbarItem.js
var h = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/></svg>", g = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708\"/></svg>", _ = (e) => e ? Array.from(e.querySelectorAll(":scope > li > .a_navbar__control")).filter((e) => !e.matches(":disabled, a:not([href])")) : [], v = (e) => !!e && getComputedStyle(e).direction === "rtl", y = {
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
		let r = i("aNavbar"), h = s(void 0), g = s(void 0), y, b = n(() => l(t.item, r.keyChildren.value) || []), x = n(() => b.value.length > 0), S = n(() => !!(t.item.to || t.item.href)), C = n(() => x.value && r.isOpen(t.path)), w = n(() => r.isAccordion.value), T = n(() => l(t.item, r.keyLabel.value)), E = n(() => `${r.navId.value}_button_${t.path}`), D = n(() => `${r.navId.value}_submenu_${t.path}`), O = n(() => {
			let e = (t) => t.some((t) => t.isActive || e(l(t, r.keyChildren.value) || []));
			return e(b.value);
		}), k = () => {
			y?.(), y = void 0;
		}, A = async () => {
			k(), await a();
			let n = h.value, i = g.value;
			if (w.value || !n || !i) return;
			let o = v(n) ? "left-start" : "right-start";
			y = u(n, i, () => {
				d(n, i, {
					placement: t.level === 0 ? "bottom-start" : o,
					strategy: r.overflow.value === "scroll" ? "fixed" : "absolute",
					middleware: [
						p(t.level === 0 ? 4 : 0),
						f(),
						m({ padding: 8 })
					]
				}).then(({ x: a, y: o }) => {
					if (r.isCloseByButtonInvisibleInViewport.value && e(n, i)) {
						let e = !!g.value?.contains(document.activeElement);
						r.close(t.path), e && document.getElementById(E.value)?.focus({ preventScroll: !0 });
					} else g.value && Object.assign(g.value.style, {
						left: `${a}px`,
						top: `${o}px`
					});
				});
			});
		};
		c(C, (e) => {
			e ? A() : k();
		}), o(k);
		let j = () => {
			a(() => _(g.value)[0]?.focus());
		}, M = () => {
			document.getElementById(`${r.navId.value}_button_${r.getParentPath(t.path)}`)?.focus();
		};
		return {
			buttonId: E,
			children: b,
			hasChildren: x,
			hasLink: S,
			isAccordion: w,
			isActiveParent: O,
			isOpen: C,
			label: T,
			liRef: h,
			navbar: r,
			onKeydown: (e) => {
				if (w.value) return;
				let n = h.value?.parentElement, i = _(n), a = i.indexOf(e.currentTarget), o = v(h.value), s = o ? "ArrowLeft" : "ArrowRight", c = o ? "ArrowRight" : "ArrowLeft", l = t.level === 0, u = (e) => {
					i.length && i[(a + e + i.length) % i.length].focus();
				}, d = !0;
				e.key === "Home" ? i[0]?.focus() : e.key === "End" ? i[i.length - 1]?.focus() : l && e.key === s ? u(1) : l && e.key === c ? u(-1) : l && e.key === "ArrowDown" && x.value ? (r.open(t.path), j()) : !l && e.key === "ArrowDown" ? u(1) : !l && e.key === "ArrowUp" ? u(-1) : !l && e.key === s && x.value ? (r.open(t.path), j()) : !l && e.key === c ? (r.close(r.getParentPath(t.path)), M()) : d = !1, d && (e.preventDefault(), e.stopPropagation());
			},
			onMouseenter: () => {
				r.isHover.value && x.value && !w.value && r.openLater(t.path);
			},
			onMouseleave: () => {
				r.isHover.value && x.value && !w.value && r.closeLater(t.path);
			},
			onToggle: () => {
				r.toggle(t.path);
			},
			submenuId: D,
			submenuRef: g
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
		}, a = this.isAccordion || this.level === 0 ? h : g, o = this.hasLink && r(t, {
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
			}, this.children.map((e, t) => r(y, {
				key: `${t}_${l(e, this.navbar.keyId.value) ?? ""}`,
				item: e,
				level: this.level + 1,
				path: `${this.path}.${t}`
			})))
		]);
	}
};
//#endregion
export { y as default };
