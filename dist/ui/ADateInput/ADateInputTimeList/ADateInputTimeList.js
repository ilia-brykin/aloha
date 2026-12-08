import { getFloatingProps as e } from "../../../compositionAPI/AFloatingAPI.js";
import t from "../compositionAPI/FloatingAPI.js";
import { scrollIntoList as n } from "../../../utils/scrollIntoList.js";
import { h as r, nextTick as i, onMounted as a, ref as o, watch as s } from "vue";
//#region src/ui/ADateInput/ADateInputTimeList/ADateInputTimeList.js
var c = {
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
		...e({
			componentName: "ADateInput",
			floatingOffset: 4
		}),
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
	setup(e, { emit: r }) {
		let c = o(void 0), l = o(void 0);
		t(e, {
			floatingRef: c,
			onReferenceHidden: () => r("close", {
				focusButton: !0,
				preventScroll: !0
			})
		});
		let u = () => e.options.findIndex((e) => !e.disabled), d = e.options.findIndex((t) => t.text === e.selected), f = o(d === -1 ? u() : d), p = (t) => `${e.id}_${t}`, m = () => {
			i(() => {
				n(document.getElementById(p(f.value)), l.value);
			});
		};
		s(f, m);
		let h = (t, n) => {
			let r = t;
			do
				r += n;
			while (r >= 0 && r < e.options.length && e.options[r].disabled);
			r >= 0 && r < e.options.length && (f.value = r);
		}, g = (t) => {
			let n = e.options[t];
			n && !n.disabled && r("select", n);
		};
		return a(() => {
			l.value?.focus({ preventScroll: !0 }), m();
		}), {
			activeIndex: f,
			getOptionId: p,
			listRef: l,
			onKeydown: (t) => {
				let n = {
					ArrowDown: () => h(f.value, 1),
					ArrowUp: () => h(f.value, -1),
					Home: () => h(-1, 1),
					End: () => h(e.options.length, -1),
					Enter: () => g(f.value),
					" ": () => g(f.value)
				};
				n[t.key] ? (t.preventDefault(), n[t.key]()) : t.key === "Escape" ? (t.preventDefault(), t.stopPropagation(), r("close", { focusButton: !0 })) : t.key === "Tab" && r("close", { focusButton: !1 });
			},
			rootRef: c,
			select: g
		};
	},
	render() {
		return r("div", {
			ref: "rootRef",
			class: ["a_date_input__time_list", { a_date_input__popup_in_body: this.inBody }],
			"data-owner": this.ownerId
		}, [r("ul", {
			ref: "listRef",
			id: this.id,
			class: "a_date_input__time_list__ul",
			role: "listbox",
			tabindex: 0,
			"aria-label": this.label,
			"aria-activedescendant": this.activeIndex === -1 ? void 0 : this.getOptionId(this.activeIndex),
			onKeydown: this.onKeydown
		}, this.options.map((e, t) => r("li", {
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
export { c as default };
