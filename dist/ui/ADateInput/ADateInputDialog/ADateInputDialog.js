import e from "../../../AIcon/AIcon.js";
import t from "../compositionAPI/FloatingAPI.js";
import { getFloatingProps as n } from "../../../compositionAPI/AFloatingAPI.js";
import r from "./compositionAPI/GridAPI.js";
import i from "../compositionAPI/LocaleAPI.js";
import { getTranslatedText as a } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import "../../../AIcon/Icons/ChevronDown.js";
import { compareByUnit as o, isSameUnit as s, isoWeek as c, quarterOf as l, weekday as u } from "../utils/dateUtils.js";
import { h as d, onMounted as f, ref as p } from "vue";
// src/ui/ADateInput/ADateInputDialog/ADateInputDialog.js
var m = "button:not([disabled]), [tabindex=\"0\"]", h = {
	day: [
		{
			direction: -1,
			isYear: !0,
			text: "_A_DATE_INPUT_PREV_YEAR_",
			symbol: "«"
		},
		{
			direction: -1,
			text: "_A_DATE_INPUT_PREV_MONTH_",
			symbol: "‹"
		},
		{
			direction: 1,
			text: "_A_DATE_INPUT_NEXT_MONTH_",
			symbol: "›"
		},
		{
			direction: 1,
			isYear: !0,
			text: "_A_DATE_INPUT_NEXT_YEAR_",
			symbol: "»"
		}
	],
	month: [{
		direction: -1,
		text: "_A_DATE_INPUT_PREV_YEAR_",
		symbol: "‹"
	}, {
		direction: 1,
		text: "_A_DATE_INPUT_NEXT_YEAR_",
		symbol: "›"
	}],
	quarter: [{
		direction: -1,
		text: "_A_DATE_INPUT_PREV_YEAR_",
		symbol: "‹"
	}, {
		direction: 1,
		text: "_A_DATE_INPUT_NEXT_YEAR_",
		symbol: "›"
	}],
	year: [{
		direction: -1,
		text: "_A_DATE_INPUT_PREV_YEARS_",
		symbol: "‹"
	}, {
		direction: 1,
		text: "_A_DATE_INPUT_NEXT_YEARS_",
		symbol: "›"
	}]
}, g = {
	name: "ADateInputDialog",
	props: {
		firstDayOfWeek: {
			type: Number,
			required: !0
		},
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
		...n({
			componentName: "ADateInput",
			floatingOffset: 4
		}),
		inline: {
			type: Boolean,
			required: !1
		},
		isDateDisabled: {
			type: Function,
			required: !1,
			default: void 0
		},
		label: {
			type: String,
			required: !0
		},
		locale: {
			type: String,
			required: !1,
			default: void 0
		},
		max: {
			type: Object,
			required: !1,
			default: void 0
		},
		min: {
			type: Object,
			required: !1,
			default: void 0
		},
		ownerId: {
			type: String,
			required: !1,
			default: void 0
		},
		months: {
			type: Number,
			required: !1,
			default: 1
		},
		rangeBackwards: {
			type: Boolean,
			required: !1
		},
		rangeEnd: {
			type: Object,
			required: !1,
			default: void 0
		},
		rangeIndex: {
			type: Number,
			required: !1,
			default: void 0
		},
		rangeStart: {
			type: Object,
			required: !1,
			default: void 0
		},
		selected: {
			type: Object,
			required: !1,
			default: void 0
		},
		shortcuts: {
			type: Array,
			required: !1,
			default: () => []
		},
		showToday: {
			type: Boolean,
			required: !1
		},
		showWeekNumbers: {
			type: Boolean,
			required: !1
		},
		unit: {
			type: String,
			required: !1,
			default: "day"
		}
	},
	emits: [
		"close",
		"select",
		"shortcut"
	],
	setup(e, n) {
		let a = p(void 0), c = p(void 0), { formatDateLong: l, formatMonthName: u, formatMonthTitle: d, getWeekdayName: h } = i(e), { cellUnit: g, changePage: _, changeYear: v, focusCell: y, focusDate: b, getCellIso: x, hoverDate: S, isDisabled: C, isInPreview: w, isTodayDisabled: T, monthGrids: E, onGridKeydown: D, pageStartYear: O, rows: k, select: A, selectToday: j, showBiggerView: M, today: N, view: P } = r(e, n, { gridRef: a });
		return t(e, {
			floatingRef: c,
			onReferenceHidden: () => n.emit("close", {
				focusButton: !0,
				preventScroll: !0
			})
		}), f(() => {
			e.inline || y();
		}), {
			cellUnit: g,
			changePage: _,
			changeYear: v,
			focusDate: b,
			formatDateLong: l,
			formatMonthName: u,
			formatMonthTitle: d,
			getCellIso: x,
			getWeekdayName: h,
			gridRef: a,
			hoverDate: S,
			isDisabled: C,
			isInPreview: w,
			isInRange: (t) => !!e.rangeStart && !!e.rangeEnd && o(t, e.rangeStart, g.value) >= 0 && o(t, e.rangeEnd, g.value) <= 0,
			isSelected: (t) => [
				e.selected,
				e.rangeStart,
				e.rangeEnd
			].some((e) => s(t, e, g.value)),
			isTodayDisabled: T,
			monthGrids: E,
			onGridKeydown: D,
			onKeydown: (t) => {
				if (!e.inline) {
					if (t.key === "Escape") t.preventDefault(), t.stopPropagation(), n.emit("close");
					else if (t.key === "Tab") {
						let e = Array.from(c.value.querySelectorAll(m)), n = e[0], r = e[e.length - 1];
						t.shiftKey && document.activeElement === n ? (t.preventDefault(), r.focus()) : !t.shiftKey && document.activeElement === r && (t.preventDefault(), n.focus());
					}
				}
			},
			pageStartYear: O,
			rootRef: c,
			rows: k,
			select: A,
			selectToday: j,
			showBiggerView: M,
			today: N,
			view: P
		};
	},
	render() {
		let t = `${this.id}_title`, n = `${this.id}_hint`, r = {
			day: () => this.monthGrids.map((e) => this.formatMonthTitle(e.month)).join(" – "),
			month: () => `${this.focusDate.year}`,
			quarter: () => `${this.focusDate.year}`,
			year: () => `${this.pageStartYear} – ${this.pageStartYear + 11}`
		}, i = {
			day: "_A_DATE_INPUT_CHOOSE_MONTH_",
			month: "_A_DATE_INPUT_CHOOSE_YEAR_",
			quarter: "_A_DATE_INPUT_CHOOSE_YEAR_"
		}, o = ({ direction: e, isYear: t, text: n, symbol: r }) => {
			let i = a({ placeholder: n });
			return d("button", {
				key: n,
				type: "button",
				class: "a_date_input__nav",
				"aria-label": i,
				title: i,
				onClick: () => t ? this.changeYear(e) : this.changePage(e)
			}, [d("span", { "aria-hidden": "true" }, r)]);
		}, f = h[this.view], p = f.length / 2, m = (e, t) => {
			if (this.view === "day") return [
				d("span", { "aria-hidden": "true" }, e.day),
				d("span", { class: "a_sr_only" }, this.formatDateLong(e)),
				this.$slots.day && this.$slots.day({
					date: this.getCellIso(e),
					day: e.day,
					isDisabled: this.isDisabled(e),
					isOtherMonth: e.month !== t.month,
					isSelected: s(e, this.selected, this.cellUnit),
					isToday: s(e, this.today, "day")
				})
			];
			if (this.view === "month") return [d("span", { "aria-hidden": "true" }, this.formatMonthName(e.month)), d("span", { class: "a_sr_only" }, this.formatMonthTitle(e))];
			if (this.view === "quarter") {
				let t = l(e);
				return [d("span", { "aria-hidden": "true" }, `${a({ placeholder: "_A_DATE_INPUT_QUARTER_SHORT_" })}${t}`), d("span", { class: "a_sr_only" }, `${a({ placeholder: "_A_DATE_INPUT_QUARTER_" })} ${t} ${e.year}: ${this.formatMonthName(e.month, "long")} – ${this.formatMonthName(e.month + 2, "long")}`)];
			}
			return `${e.year}`;
		}, g = (e, t) => {
			if (!e) return d("td", { class: "a_date_input__day_empty" });
			let n = this.isSelected(e), r = s(e, this.today, this.view);
			return d("td", {
				key: this.getCellIso(e),
				class: ["a_date_input__day", {
					a_date_input__day_other_month: this.view === "day" && e.month !== t.month,
					a_date_input__day_selected: n,
					a_date_input__day_in_range: this.isInRange(e),
					a_date_input__day_in_preview: this.isInPreview(e),
					a_date_input__day_today: r
				}],
				tabindex: s(e, this.focusDate, this.view) ? 0 : -1,
				"data-date": this.getCellIso(e),
				"aria-selected": n ? "true" : "false",
				"aria-disabled": this.isDisabled(e) ? "true" : void 0,
				"aria-current": r ? "date" : void 0,
				onClick: () => this.select(e),
				onMouseenter: () => {
					this.hoverDate = e;
				}
			}, m(e, t));
		}, _ = Array.from({ length: 7 }, (e, t) => (this.firstDayOfWeek + t) % 7), v = (e) => {
			let t = e.find((e) => e && u(e) === 4) || e.find(Boolean);
			return c(t).week;
		}, y = (e) => {
			let n = this.formatMonthTitle(e.month);
			return d("table", {
				key: n,
				class: "a_date_input__grid",
				role: "grid",
				"aria-labelledby": this.monthGrids.length === 1 ? t : void 0,
				"aria-label": this.monthGrids.length > 1 ? n : void 0,
				onKeydown: this.onGridKeydown
			}, [
				this.monthGrids.length > 1 && d("caption", {
					class: "a_date_input__caption",
					"aria-hidden": "true"
				}, n),
				d("thead", [d("tr", [this.showWeekNumbers && d("th", {
					scope: "col",
					class: "a_date_input__week",
					abbr: a({ placeholder: "_A_DATE_INPUT_WEEK_" })
				}, a({ placeholder: "_A_DATE_INPUT_WEEK_SHORT_" })), ..._.map((e) => d("th", {
					key: e,
					scope: "col",
					abbr: this.getWeekdayName(e, "long")
				}, this.getWeekdayName(e, "short")))])]),
				d("tbody", e.rows.map((t, n) => d("tr", { key: n }, [this.showWeekNumbers && d("th", {
					scope: "row",
					class: "a_date_input__week"
				}, v(t)), ...t.map((t) => g(t, e.month))])))
			]);
		}, b = i[this.view] && a({ placeholder: i[this.view] });
		return d("div", {
			ref: "rootRef",
			id: this.id,
			class: [
				"a_date_input__dialog",
				`a_date_input__dialog_${this.view}`,
				{
					a_date_input__dialog_inline: this.inline,
					a_date_input__popup_in_body: this.inBody && !this.inline
				}
			],
			role: this.inline ? "group" : "dialog",
			"aria-modal": this.inline ? void 0 : "true",
			"data-owner": this.ownerId,
			"aria-label": this.label,
			"aria-describedby": n,
			onKeydown: this.onKeydown
		}, [
			d("div", { class: "a_date_input__header" }, [
				...f.slice(0, p).map(o),
				d("div", { class: "a_date_input__heading" }, [d("h2", {
					id: t,
					class: "a_date_input__title",
					"aria-live": "polite"
				}, r[this.view]()), b && d("button", {
					type: "button",
					class: "a_date_input__nav a_date_input__view",
					"aria-label": b,
					title: b,
					onClick: this.showBiggerView
				}, [d(e, {
					icon: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-chevron-down\" viewBox=\"0 0 16 16\">\n  <path fill-rule=\"evenodd\" d=\"M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708\"/>\n</svg>",
					class: "a_date_input__view__icon"
				})])]),
				...f.slice(p).map(o)
			]),
			d("div", {
				ref: "gridRef",
				class: "a_date_input__grids",
				onMouseleave: () => {
					this.hoverDate = null;
				}
			}, this.view === "day" ? this.monthGrids.map(y) : [d("table", {
				class: "a_date_input__grid",
				role: "grid",
				"aria-labelledby": t,
				onKeydown: this.onGridKeydown
			}, [d("tbody", this.rows.map((e) => d("tr", { key: this.getCellIso(e[0]) }, e.map((e) => g(e, e)))))])]),
			d("div", { class: "a_date_input__footer" }, [
				d("p", {
					id: n,
					class: "a_sr_only"
				}, a({ placeholder: "_A_DATE_INPUT_KEYBOARD_HINT_" })),
				this.shortcuts.length > 0 && d("div", {
					class: "a_date_input__shortcuts",
					role: "group",
					"aria-label": a({ placeholder: "_A_DATE_INPUT_SHORTCUTS_" })
				}, this.shortcuts.map((e, t) => d("button", {
					key: t,
					type: "button",
					class: "a_btn a_btn_link a_btn_small",
					onClick: () => this.$emit("shortcut", e)
				}, a({ placeholder: e.label })))),
				this.$slots.footer && this.$slots.footer({ close: () => this.$emit("close") }),
				this.showToday && d("button", {
					type: "button",
					class: "a_btn a_btn_link a_btn_small a_date_input__today",
					disabled: this.isTodayDisabled,
					onClick: this.selectToday
				}, a({ placeholder: "_A_DATE_INPUT_TODAY_" })),
				!this.inline && d("button", {
					type: "button",
					class: "a_btn a_btn_outline_primary a_btn_small",
					onClick: () => this.$emit("close")
				}, a({ placeholder: "_A_DATE_INPUT_CLOSE_" }))
			])
		]);
	}
};
export { g as default };
