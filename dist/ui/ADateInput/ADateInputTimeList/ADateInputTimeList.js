import e from "../compositionAPI/FloatingAPI.js";
import { scrollIntoList as t } from "../../../utils/scrollIntoList.js";
import { h as n, nextTick as r, onMounted as i, ref as a, watch as o } from "vue";
//#region src/ui/ADateInput/ADateInputTimeList/ADateInputTimeList.js
var s = {
	name: "ADateInputTimeList",
	props: {
		getReference: {
			type: Function,
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !0
		},
		inBody: {
			type: Boolean,
			required: !1
		},
		isCloseByButtonInvisibleInViewport: {
			type: Boolean,
			required: !1
		},
		label: {
			type: String,
			required: !0
		},
		options: {
			type: Array,
			required: !0
		},
		ownerId: {
			type: String,
			required: !1,
			default: void 0
		},
		selected: {
			type: String,
			required: !1,
			default: void 0
		}
	},
	emits: ["close", "select"],
	setup(n, { emit: s }) {
		let c = a(void 0), l = a(void 0);
		e(n, {
			floatingRef: c,
			onReferenceHidden: () => s("close", {
				focusButton: !0,
				preventScroll: !0
			})
		});
		let u = () => n.options.findIndex((e) => !e.disabled), d = n.options.findIndex((e) => e.text === n.selected), f = a(d === -1 ? u() : d), p = (e) => `${n.id}_${e}`, m = () => {
			r(() => {
				t(document.getElementById(p(f.value)), l.value);
			});
		};
		o(f, m);
		let h = (e, t) => {
			let r = e;
			do
				r += t;
			while (r >= 0 && r < n.options.length && n.options[r].disabled);
			r >= 0 && r < n.options.length && (f.value = r);
		}, g = (e) => {
			let t = n.options[e];
			t && !t.disabled && s("select", t);
		};
		return i(() => {
			l.value?.focus({ preventScroll: !0 }), m();
		}), {
			activeIndex: f,
			getOptionId: p,
			listRef: l,
			onKeydown: (e) => {
				let t = {
					ArrowDown: () => h(f.value, 1),
					ArrowUp: () => h(f.value, -1),
					Home: () => h(-1, 1),
					End: () => h(n.options.length, -1),
					Enter: () => g(f.value),
					" ": () => g(f.value)
				};
				t[e.key] ? (e.preventDefault(), t[e.key]()) : e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), s("close", { focusButton: !0 })) : e.key === "Tab" && s("close", { focusButton: !1 });
			},
			rootRef: c,
			select: g
		};
	},
	render() {
		return n("div", {
			ref: "rootRef",
			class: ["a_date_input__time_list", { a_date_input__popup_in_body: this.inBody }],
			"data-owner": this.ownerId
		}, [n("ul", {
			ref: "listRef",
			id: this.id,
			class: "a_date_input__time_list__ul",
			role: "listbox",
			tabindex: 0,
			"aria-label": this.label,
			"aria-activedescendant": this.activeIndex === -1 ? void 0 : this.getOptionId(this.activeIndex),
			onKeydown: this.onKeydown
		}, this.options.map((e, t) => n("li", {
			key: e.value,
			id: this.getOptionId(t),
			class: ["a_date_input__time_list__option", {
				a_date_input__time_list__option_active: t === this.activeIndex,
				a_date_input__time_list__option_selected: e.text === this.selected
			}],
			role: "option",
			"aria-selected": e.text === this.selected ? "true" : "false",
			"aria-disabled": e.disabled ? "true" : void 0,
			onClick: () => this.select(t)
		}, e.text)))]);
	}
};
//#endregion
export { s as default };
