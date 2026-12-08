import e from "../../../AIcon/AIcon.js";
import { getTranslatedText as t } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { getFloatingProps as n } from "../../../compositionAPI/AFloatingAPI.js";
import r from "../compositionAPI/FloatingAPI.js";
import { compareByUnit as i, isSameUnit as a, isoWeek as o, quarterOf as s, weekday as c } from "../utils/dateUtils.js";
import l from "./compositionAPI/GridAPI.js";
import u from "../compositionAPI/LocaleAPI.js";
import d from "../../../AIcon/Icons/ChevronDown.js";
import { h as f, onMounted as p, ref as m } from "vue";
//#region src/ui/ADateInput/ADateInputDialog/ADateInputDialog.js
var h = "button:not([disabled]), [tabindex=\"0\"]", g = {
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
}, _ = {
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
	setup(e, t) {
		let n = m(void 0), o = m(void 0), { formatDateLong: s, formatMonthName: c, formatMonthTitle: d, getWeekdayName: f } = u(e), { cellUnit: g, changePage: _, changeYear: v, focusCell: y, focusDate: b, getCellIso: x, hoverDate: S, isDisabled: C, isInPreview: w, isTodayDisabled: T, monthGrids: E, onGridKeydown: D, pageStartYear: O, rows: k, select: A, selectToday: j, showBiggerView: M, today: N, view: P } = l(e, t, { gridRef: n });
		return r(e, {
			floatingRef: o,
			onReferenceHidden: () => t.emit("close", {
				focusButton: !0,
				preventScroll: !0
			})
		}), p(() => {
			e.inline || y();
		}), {
			cellUnit: g,
			changePage: _,
			changeYear: v,
			focusDate: b,
			formatDateLong: s,
			formatMonthName: c,
			formatMonthTitle: d,
			getCellIso: x,
			getWeekdayName: f,
			gridRef: n,
			hoverDate: S,
			isDisabled: C,
			isInPreview: w,
			isInRange: (t) => !!e.rangeStart && !!e.rangeEnd && i(t, e.rangeStart, g.value) >= 0 && i(t, e.rangeEnd, g.value) <= 0,
			isSelected: (t) => [
				e.selected,
				e.rangeStart,
				e.rangeEnd
			].some((e) => a(t, e, g.value)),
			isTodayDisabled: T,
			monthGrids: E,
			onGridKeydown: D,
			onKeydown: (n) => {
				if (!e.inline) {
					if (n.key === "Escape") n.preventDefault(), n.stopPropagation(), t.emit("close");
					else if (n.key === "Tab") {
						let e = Array.from(o.value.querySelectorAll(h)), t = e[0], r = e[e.length - 1];
						n.shiftKey && document.activeElement === t ? (n.preventDefault(), r.focus()) : !n.shiftKey && document.activeElement === r && (n.preventDefault(), t.focus());
					}
				}
			},
			pageStartYear: O,
			rootRef: o,
			rows: k,
			select: A,
			selectToday: j,
			showBiggerView: M,
			today: N,
			view: P
		};
	},
	render() {
		let n = `${this.id}_title`, r = `${this.id}_hint`, i = {
			day: () => this.monthGrids.map((e) => this.formatMonthTitle(e.month)).join(" – "),
			month: () => `${this.focusDate.year}`,
			quarter: () => `${this.focusDate.year}`,
			year: () => `${this.pageStartYear} – ${this.pageStartYear + 11}`
		}, l = {
			day: "_A_DATE_INPUT_CHOOSE_MONTH_",
			month: "_A_DATE_INPUT_CHOOSE_YEAR_",
			quarter: "_A_DATE_INPUT_CHOOSE_YEAR_"
		}, u = ({ direction: e, isYear: n, text: r, symbol: i }) => {
			let a = t({ placeholder: r });
			return f("button", {
				key: r,
				type: "button",
				class: "a_date_input__nav",
				"aria-label": a,
				title: a,
				onClick: () => n ? this.changeYear(e) : this.changePage(e)
			}, [f("span", { "aria-hidden": "true" }, i)]);
		}, p = g[this.view], m = p.length / 2, h = (e, n) => {
			if (this.view === "day") return [
				f("span", { "aria-hidden": "true" }, e.day),
				f("span", { class: "a_sr_only" }, this.formatDateLong(e)),
				this.$slots.day && this.$slots.day({
					date: this.getCellIso(e),
					day: e.day,
					isDisabled: this.isDisabled(e),
					isOtherMonth: e.month !== n.month,
					isSelected: a(e, this.selected, this.cellUnit),
					isToday: a(e, this.today, "day")
				})
			];
			if (this.view === "month") return [f("span", { "aria-hidden": "true" }, this.formatMonthName(e.month)), f("span", { class: "a_sr_only" }, this.formatMonthTitle(e))];
			if (this.view === "quarter") {
				let n = s(e);
				return [f("span", { "aria-hidden": "true" }, `${t({ placeholder: "_A_DATE_INPUT_QUARTER_SHORT_" })}${n}`), f("span", { class: "a_sr_only" }, `${t({ placeholder: "_A_DATE_INPUT_QUARTER_" })} ${n} ${e.year}: ${this.formatMonthName(e.month, "long")} – ${this.formatMonthName(e.month + 2, "long")}`)];
			}
			return `${e.year}`;
		}, _ = (e, t) => {
			if (!e) return f("td", { class: "a_date_input__day_empty" });
			let n = this.isSelected(e), r = a(e, this.today, this.view);
			return f("td", {
				key: this.getCellIso(e),
				class: ["a_date_input__day", {
					a_date_input__day_other_month: this.view === "day" && e.month !== t.month,
					a_date_input__day_selected: n,
					a_date_input__day_in_range: this.isInRange(e),
					a_date_input__day_in_preview: this.isInPreview(e),
					a_date_input__day_today: r
				}],
				tabindex: a(e, this.focusDate, this.view) ? 0 : -1,
				"data-date": this.getCellIso(e),
				"aria-selected": n ? "true" : "false",
				"aria-disabled": this.isDisabled(e) ? "true" : void 0,
				"aria-current": r ? "date" : void 0,
				onClick: () => this.select(e),
				onMouseenter: () => {
					this.hoverDate = e;
				}
			}, h(e, t));
		}, v = Array.from({ length: 7 }, (e, t) => (this.firstDayOfWeek + t) % 7), y = (e) => {
			let t = e.find((e) => e && c(e) === 4) || e.find(Boolean);
			return o(t).week;
		}, b = (e) => {
			let r = this.formatMonthTitle(e.month);
			return f("table", {
				key: r,
				class: "a_date_input__grid",
				role: "grid",
				"aria-labelledby": this.monthGrids.length === 1 ? n : void 0,
				"aria-label": this.monthGrids.length > 1 ? r : void 0,
				onKeydown: this.onGridKeydown
			}, [
				this.monthGrids.length > 1 && f("caption", {
					class: "a_date_input__caption",
					"aria-hidden": "true"
				}, r),
				f("thead", [f("tr", [this.showWeekNumbers && f("th", {
					scope: "col",
					class: "a_date_input__week",
					abbr: t({ placeholder: "_A_DATE_INPUT_WEEK_" })
				}, t({ placeholder: "_A_DATE_INPUT_WEEK_SHORT_" })), ...v.map((e) => f("th", {
					key: e,
					scope: "col",
					abbr: this.getWeekdayName(e, "long")
				}, this.getWeekdayName(e, "short")))])]),
				f("tbody", e.rows.map((t, n) => f("tr", { key: n }, [this.showWeekNumbers && f("th", {
					scope: "row",
					class: "a_date_input__week"
				}, y(t)), ...t.map((t) => _(t, e.month))])))
			]);
		}, x = l[this.view] && t({ placeholder: l[this.view] });
		return f("div", {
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
			"aria-describedby": r,
			onKeydown: this.onKeydown
		}, [
			f("div", { class: "a_date_input__header" }, [
				...p.slice(0, m).map(u),
				f("div", { class: "a_date_input__heading" }, [f("h2", {
					id: n,
					class: "a_date_input__title",
					"aria-live": "polite"
				}, i[this.view]()), x && f("button", {
					type: "button",
					class: "a_date_input__nav a_date_input__view",
					"aria-label": x,
					title: x,
					onClick: this.showBiggerView
				}, [f(e, {
					icon: d,
					class: "a_date_input__view__icon"
				})])]),
				...p.slice(m).map(u)
			]),
			f("div", {
				ref: "gridRef",
				class: "a_date_input__grids",
				onMouseleave: () => {
					this.hoverDate = null;
				}
			}, this.view === "day" ? this.monthGrids.map(b) : [f("table", {
				class: "a_date_input__grid",
				role: "grid",
				"aria-labelledby": n,
				onKeydown: this.onGridKeydown
			}, [f("tbody", this.rows.map((e) => f("tr", { key: this.getCellIso(e[0]) }, e.map((e) => _(e, e)))))])]),
			f("div", { class: "a_date_input__footer" }, [
				f("p", {
					id: r,
					class: "a_sr_only"
				}, t({ placeholder: "_A_DATE_INPUT_KEYBOARD_HINT_" })),
				this.shortcuts.length > 0 && f("div", {
					class: "a_date_input__shortcuts",
					role: "group",
					"aria-label": t({ placeholder: "_A_DATE_INPUT_SHORTCUTS_" })
				}, this.shortcuts.map((e, n) => f("button", {
					key: n,
					type: "button",
					class: "a_btn a_btn_link a_btn_small",
					onClick: () => this.$emit("shortcut", e)
				}, t({ placeholder: e.label })))),
				this.$slots.footer && this.$slots.footer({ close: () => this.$emit("close") }),
				this.showToday && f("button", {
					type: "button",
					class: "a_btn a_btn_link a_btn_small a_date_input__today",
					disabled: this.isTodayDisabled,
					onClick: this.selectToday
				}, t({ placeholder: "_A_DATE_INPUT_TODAY_" })),
				!this.inline && f("button", {
					type: "button",
					class: "a_btn a_btn_outline_primary a_btn_small",
					onClick: () => this.$emit("close")
				}, t({ placeholder: "_A_DATE_INPUT_CLOSE_" }))
			])
		]);
	}
};
//#endregion
export { _ as default };
