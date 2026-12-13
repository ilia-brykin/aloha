import e from "../AIcon/AIcon.js";
import { getTranslatedAttributes as t } from "../ATranslation/compositionAPI/UtilsAPI.js";
import n from "../ATranslation/ATranslation.js";
import r from "../AButton/AButton.js";
import i from "../ALink/ALink.js";
import { h as a, nextTick as o } from "vue";
//#region src/ABreadcrumb/ABreadcrumb.js
var s = {
	name: "ABreadcrumb",
	props: {
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		ariaLabel: {
			type: String,
			required: !1,
			default: "_A_BREADCRUMB_ARIA_LABEL_"
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		items: {
			type: Array,
			required: !1,
			default: () => []
		},
		maxItems: {
			type: Number,
			required: !1,
			default: void 0,
			validator: (e) => e >= 2
		},
		separator: {
			type: String,
			required: !1,
			default: "›"
		}
	},
	data() {
		return { isExpanded: !1 };
	},
	computed: { hiddenCount() {
		return this.isExpanded || !this.maxItems || this.items.length <= this.maxItems ? 0 : this.items.length - this.maxItems;
	} },
	watch: { items() {
		this.isExpanded = !1;
	} },
	methods: {
		async expand() {
			this.isExpanded = !0, await o();
			let e = this.$el?.querySelectorAll(".a_breadcrumb__item")[1], t = e?.querySelector("a") || e;
			t === e && e && e.setAttribute("tabindex", "-1"), t?.focus();
		},
		renderSeparator(e) {
			return e === 0 || !this.separator ? null : a("span", {
				class: "a_breadcrumb__separator",
				"aria-hidden": "true"
			}, this.separator);
		},
		renderItem(t, r) {
			let o = r === this.items.length - 1, s = !o && !!(t.to || t.href), c = t.extra || this.extra;
			return a("li", {
				key: t.id ?? r,
				class: "a_breadcrumb__item"
			}, [this.renderSeparator(r), s ? a(i, {
				class: "a_breadcrumb__link",
				alwaysTranslate: this.alwaysTranslate,
				extra: c,
				href: t.href,
				iconLeft: t.icon,
				text: t.label,
				to: t.to,
				attributes: t.to ? { ariaCurrentValue: "false" } : void 0
			}) : a("span", {
				class: ["a_breadcrumb__text", { a_breadcrumb__current: o }],
				"aria-current": o ? "page" : void 0
			}, [t.icon && a(e, {
				class: "a_breadcrumb__icon",
				icon: t.icon
			}), a(n, {
				alwaysTranslate: this.alwaysTranslate,
				extra: c,
				tag: "span",
				text: t.label
			})])]);
		},
		renderMore() {
			return a("li", {
				key: "a_breadcrumb__more",
				class: "a_breadcrumb__item"
			}, [this.renderSeparator(1), a(r, {
				class: "a_btn a_btn_link a_breadcrumb__more",
				alwaysTranslate: this.alwaysTranslate,
				extra: { count: this.hiddenCount },
				text: "…",
				textAriaHidden: !0,
				textScreenReader: "_A_BREADCRUMB_SHOW_HIDDEN_",
				title: "_A_BREADCRUMB_SHOW_HIDDEN_",
				type: "button",
				onClick: this.expand
			})]);
		}
	},
	render() {
		if (!this.items?.length) return null;
		let e = this.hiddenCount ? [
			this.renderItem(this.items[0], 0),
			this.renderMore(),
			...this.items.map((e, t) => ({
				item: e,
				index: t
			})).slice(1 + this.hiddenCount).map(({ item: e, index: t }) => this.renderItem(e, t))
		] : this.items.map((e, t) => this.renderItem(e, t));
		return a("nav", {
			class: "a_breadcrumb",
			...t({
				attr: "aria-label",
				placeholder: this.ariaLabel,
				extra: this.extra
			})
		}, [a("ol", {
			class: "a_breadcrumb__list",
			role: "list"
		}, e)]);
	}
};
//#endregion
export { s as default };
