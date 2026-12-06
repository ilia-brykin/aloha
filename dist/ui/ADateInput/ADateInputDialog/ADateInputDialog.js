import e from "../../../AIcon/AIcon.js";
import { getTranslatedText as t } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import n from "../compositionAPI/FloatingAPI.js";
import { compareByUnit as r, isSameUnit as i, isoWeek as a, quarterOf as o, weekday as s } from "../utils/dateUtils.js";
import c from "./compositionAPI/GridAPI.js";
import l from "../compositionAPI/LocaleAPI.js";
import u from "../../../AIcon/Icons/ChevronDown.js";
import { h as d, onMounted as f, ref as p } from "vue";
//#region src/ui/ADateInput/ADateInputDialog/ADateInputDialog.js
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
		isCloseByButtonInvisibleInViewport: {
			type: Boolean,
			required: !1
		},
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
		let i = p(void 0), a = p(void 0), { formatDateLong: o, formatMonthName: s, formatMonthTitle: u, getWeekdayName: d } = l(e), { cellUnit: h, changePage: g, changeYear: _, focusCell: v, focusDate: y, getCellIso: b, hoverDate: x, isDisabled: S, isInPreview: C, isTodayDisabled: w, monthGrids: T, onGridKeydown: E, pageStartYear: D, rows: O, select: k, selectToday: A, showBiggerView: j, today: M, view: N } = c(e, t, { gridRef: i });
		return n(e, {
			floatingRef: a,
			onReferenceHidden: () => t.emit("close", {
				focusButton: !0,
				preventScroll: !0
			})
		}), f(() => {
			e.inline || v();
		}), {
			cellUnit: h,
			changePage: g,
			changeYear: _,
			focusDate: y,
			formatDateLong: o,
			formatMonthName: s,
			formatMonthTitle: u,
			getCellIso: b,
			getWeekdayName: d,
			gridRef: i,
			hoverDate: x,
			isDisabled: S,
			isInPreview: C,
			isInRange: (t) => !!e.rangeStart && !!e.rangeEnd && r(t, e.rangeStart, h.value) >= 0 && r(t, e.rangeEnd, h.value) <= 0,
			isTodayDisabled: w,
			monthGrids: T,
			onGridKeydown: E,
			onKeydown: (n) => {
				if (!e.inline) {
					if (n.key === "Escape") n.preventDefault(), n.stopPropagation(), t.emit("close");
					else if (n.key === "Tab") {
						let e = Array.from(a.value.querySelectorAll(m)), t = e[0], r = e[e.length - 1];
						n.shiftKey && document.activeElement === t ? (n.preventDefault(), r.focus()) : !n.shiftKey && document.activeElement === r && (n.preventDefault(), t.focus());
					}
				}
			},
			pageStartYear: D,
			rootRef: a,
			rows: O,
			select: k,
			selectToday: A,
			showBiggerView: j,
			today: M,
			view: N
		};
	},
	render() {
		let n = `${this.id}_title`, r = `${this.id}_hint`, c = {
			day: () => this.monthGrids.map((e) => this.formatMonthTitle(e.month)).join(" – "),
			month: () => `${this.focusDate.year}`,
			quarter: () => `${this.focusDate.year}`,
			year: () => `${this.pageStartYear} – ${this.pageStartYear + 11}`
		}, l = {
			day: "_A_DATE_INPUT_CHOOSE_MONTH_",
			month: "_A_DATE_INPUT_CHOOSE_YEAR_",
			quarter: "_A_DATE_INPUT_CHOOSE_YEAR_"
		}, f = ({ direction: e, isYear: n, text: r, symbol: i }) => {
			let a = t({ placeholder: r });
			return d("button", {
				key: r,
				type: "button",
				class: "a_date_input__nav",
				"aria-label": a,
				title: a,
				onClick: () => n ? this.changeYear(e) : this.changePage(e)
			}, [d("span", { "aria-hidden": "true" }, i)]);
		}, p = h[this.view], m = p.length / 2, g = (e, n) => {
			if (this.view === "day") return [
				d("span", { "aria-hidden": "true" }, e.day),
				d("span", { class: "a_sr_only" }, this.formatDateLong(e)),
				this.$slots.day && this.$slots.day({
					date: this.getCellIso(e),
					day: e.day,
					isDisabled: this.isDisabled(e),
					isOtherMonth: e.month !== n.month,
					isSelected: i(e, this.selected, this.cellUnit),
					isToday: i(e, this.today, "day")
				})
			];
			if (this.view === "month") return [d("span", { "aria-hidden": "true" }, this.formatMonthName(e.month)), d("span", { class: "a_sr_only" }, this.formatMonthTitle(e))];
			if (this.view === "quarter") {
				let n = o(e);
				return [d("span", { "aria-hidden": "true" }, `${t({ placeholder: "_A_DATE_INPUT_QUARTER_SHORT_" })}${n}`), d("span", { class: "a_sr_only" }, `${t({ placeholder: "_A_DATE_INPUT_QUARTER_" })} ${n} ${e.year}: ${this.formatMonthName(e.month, "long")} – ${this.formatMonthName(e.month + 2, "long")}`)];
			}
			return `${e.year}`;
		}, _ = (e, t) => {
			if (!e) return d("td", { class: "a_date_input__day_empty" });
			let n = i(e, this.selected, this.cellUnit), r = i(e, this.today, this.view);
			return d("td", {
				key: this.getCellIso(e),
				class: ["a_date_input__day", {
					a_date_input__day_other_month: this.view === "day" && e.month !== t.month,
					a_date_input__day_selected: n,
					a_date_input__day_in_range: this.isInRange(e),
					a_date_input__day_in_preview: this.isInPreview(e),
					a_date_input__day_today: r
				}],
				tabindex: i(e, this.focusDate, this.view) ? 0 : -1,
				"data-date": this.getCellIso(e),
				"aria-selected": n ? "true" : "false",
				"aria-disabled": this.isDisabled(e) ? "true" : void 0,
				"aria-current": r ? "date" : void 0,
				onClick: () => this.select(e),
				onMouseenter: () => {
					this.hoverDate = e;
				}
			}, g(e, t));
		}, v = Array.from({ length: 7 }, (e, t) => (this.firstDayOfWeek + t) % 7), y = (e) => {
			let t = e.find((e) => e && s(e) === 4) || e.find(Boolean);
			return a(t).week;
		}, b = (e) => {
			let r = this.formatMonthTitle(e.month);
			return d("table", {
				key: r,
				class: "a_date_input__grid",
				role: "grid",
				"aria-labelledby": this.monthGrids.length === 1 ? n : void 0,
				"aria-label": this.monthGrids.length > 1 ? r : void 0,
				onKeydown: this.onGridKeydown
			}, [
				this.monthGrids.length > 1 && d("caption", {
					class: "a_date_input__caption",
					"aria-hidden": "true"
				}, r),
				d("thead", [d("tr", [this.showWeekNumbers && d("th", {
					scope: "col",
					class: "a_date_input__week",
					abbr: t({ placeholder: "_A_DATE_INPUT_WEEK_" })
				}, t({ placeholder: "_A_DATE_INPUT_WEEK_SHORT_" })), ...v.map((e) => d("th", {
					key: e,
					scope: "col",
					abbr: this.getWeekdayName(e, "long")
				}, this.getWeekdayName(e, "short")))])]),
				d("tbody", e.rows.map((t, n) => d("tr", { key: n }, [this.showWeekNumbers && d("th", {
					scope: "row",
					class: "a_date_input__week"
				}, y(t)), ...t.map((t) => _(t, e.month))])))
			]);
		}, x = l[this.view] && t({ placeholder: l[this.view] });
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
			"aria-describedby": r,
			onKeydown: this.onKeydown
		}, [
			d("div", { class: "a_date_input__header" }, [
				...p.slice(0, m).map(f),
				d("div", { class: "a_date_input__heading" }, [d("h2", {
					id: n,
					class: "a_date_input__title",
					"aria-live": "polite"
				}, c[this.view]()), x && d("button", {
					type: "button",
					class: "a_date_input__nav a_date_input__view",
					"aria-label": x,
					title: x,
					onClick: this.showBiggerView
				}, [d(e, {
					icon: u,
					class: "a_date_input__view__icon"
				})])]),
				...p.slice(m).map(f)
			]),
			d("div", {
				ref: "gridRef",
				class: "a_date_input__grids",
				onMouseleave: () => {
					this.hoverDate = null;
				}
			}, this.view === "day" ? this.monthGrids.map(b) : [d("table", {
				class: "a_date_input__grid",
				role: "grid",
				"aria-labelledby": n,
				onKeydown: this.onGridKeydown
			}, [d("tbody", this.rows.map((e) => d("tr", { key: this.getCellIso(e[0]) }, e.map((e) => _(e, e)))))])]),
			d("div", { class: "a_date_input__footer" }, [
				d("p", {
					id: r,
					class: "a_sr_only"
				}, t({ placeholder: "_A_DATE_INPUT_KEYBOARD_HINT_" })),
				this.shortcuts.length > 0 && d("div", {
					class: "a_date_input__shortcuts",
					role: "group",
					"aria-label": t({ placeholder: "_A_DATE_INPUT_SHORTCUTS_" })
				}, this.shortcuts.map((e, n) => d("button", {
					key: n,
					type: "button",
					class: "a_btn a_btn_link a_btn_small",
					onClick: () => this.$emit("shortcut", e)
				}, t({ placeholder: e.label })))),
				this.$slots.footer && this.$slots.footer({ close: () => this.$emit("close") }),
				this.showToday && d("button", {
					type: "button",
					class: "a_btn a_btn_link a_btn_small a_date_input__today",
					disabled: this.isTodayDisabled,
					onClick: this.selectToday
				}, t({ placeholder: "_A_DATE_INPUT_TODAY_" })),
				!this.inline && d("button", {
					type: "button",
					class: "a_btn a_btn_outline_primary a_btn_small",
					onClick: () => this.$emit("close")
				}, t({ placeholder: "_A_DATE_INPUT_CLOSE_" }))
			])
		]);
	}
};
//#endregion
export { g as default };
