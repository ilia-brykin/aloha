import e from "../../../const/AKeysCode.js";
import { formatDate as t, isDateObject as n, isValidDate as r } from "../utils/index.js";
import i from "../panel/APanelDate/APanelDate.js";
import a from "../panel/APanelMonth/APanelMonth.js";
import o from "../panel/APanelTime/APanelTime.js";
import s from "../panel/APanelYear/APanelYear.js";
import c from "./compositionAPI/CalendarAPI.js";
import l from "../mixins/PanelMixin.js";
import u from "../utils/scroll-into-view.js";
import { h as d } from "vue";
import { forEach as f } from "lodash-es";
//#region src/ui/ADatepicker/ADatepickerCalendarPanel/ADatepickerCalendarPanel.js
var p = {
	name: "ADatepickerCalendarPanel",
	components: {
		APanelDate: i,
		APanelMonth: a,
		APanelTime: o,
		APanelYear: s
	},
	mixins: [l],
	props: {
		currentLanguage: {
			type: Object,
			required: !0
		},
		dateFormat: {
			type: String,
			default: "YYYY-MM-DD"
		},
		locale: {
			type: String,
			default: void 0
		},
		defaultValue: {
			validator: function(e) {
				return r(e);
			},
			default: void 0
		},
		disabledDays: {
			type: [Array, Function],
			default: function() {
				return [];
			}
		},
		endAt: {
			type: [
				String,
				Number,
				Boolean,
				Array,
				Object,
				Date,
				Function,
				Symbol
			],
			required: !1,
			default: void 0
		},
		firstDayOfWeek: {
			default: 1,
			type: Number,
			validator: (e) => e >= 1 && e <= 7
		},
		focusStartDate: {
			type: Boolean,
			required: !1
		},
		id: {
			type: String,
			required: !0
		},
		index: {
			type: Number,
			default: void 0
		},
		maxDate: {
			default: null,
			validator: function(e) {
				return !e || r(e);
			}
		},
		minDate: {
			default: null,
			validator: function(e) {
				return !e || r(e);
			}
		},
		minuteStep: {
			type: Number,
			default: 0,
			validator: (e) => e >= 0 && e <= 60
		},
		timePrecision: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => [
				"hour",
				"minute",
				"second"
			].indexOf(e) !== -1
		},
		range: {
			type: Array,
			required: !1,
			default: void 0
		},
		rangeHover: {
			type: Number,
			required: !1,
			default: void 0
		},
		startAt: {
			type: [
				String,
				Number,
				Boolean,
				Array,
				Object,
				Date,
				Function,
				Symbol
			],
			required: !1,
			default: void 0
		},
		startDate: {
			type: [
				String,
				Number,
				Boolean,
				Array,
				Object,
				Date,
				Function,
				Symbol
			],
			required: !1,
			default: void 0
		},
		type: {
			type: String,
			default: "date"
		},
		value: {
			default: null,
			validator: function(e) {
				return e === null || r(e);
			}
		},
		visible: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"closePopup",
		"hoverDate",
		"selectDate",
		"selectTime"
	],
	setup(e) {
		let { calendarMonth: t, calendarYear: n, firstYear: r, getNow: i, initCalendarValues: a } = c(e);
		return a(), {
			calendarMonth: t,
			calendarYear: n,
			firstYear: r,
			getNow: i
		};
	},
	data() {
		return {
			panel: "NONE",
			dates: [],
			isFocusPanelChild: !1,
			isWorkWithKeyboard: !1
		};
	},
	computed: {
		now: {
			get() {
				return new Date(this.calendarYear, this.calendarMonth).getTime();
			},
			set(e) {
				let t = new Date(e);
				this.calendarYear = t.getFullYear(), this.calendarMonth = t.getMonth();
			}
		},
		formatForTimePanel() {
			return typeof this.$parent.formatLocal == "string" ? this.$parent.formatLocal : this.$parent.format;
		},
		timeType() {
			return [/h+/.test(this.formatForTimePanel) ? "12" : "24", /A/.test(this.formatForTimePanel) ? "A" : "a"];
		},
		timePrecisionLocal() {
			return this.timePrecision ? this.timePrecision : this.minuteStep === 0 ? "second" : "minute";
		},
		timeHeader() {
			return this.type === "time" ? this.formatForTimePanel : this.value && t(this.value, this.dateFormat, this.locale);
		},
		yearHeader() {
			let e = this.firstYear + 9;
			return this.currentLanguage.headerYears(this.firstYear, e);
		},
		months() {
			return this.currentLanguage.months;
		},
		minDateTime() {
			return this.getCriticalTime(this.minDate);
		},
		maxDateTime() {
			return this.getCriticalTime(this.maxDate);
		},
		suffixForHeader() {
			return this.panel === "TIME" ? this.currentLanguage.placeholder.regionTime : this.currentLanguage.placeholder.regionDate;
		},
		idForHeaderParent() {
			return `${this.idForHeader}_parent`;
		},
		ariaLabelForButtonLastYear() {
			return this.panel === "YEAR" ? this.currentLanguage.buttons.lastYears : this.currentLanguage.buttons.lastYear;
		},
		ariaLabelForButtonLastMonth() {
			return this.currentLanguage.buttons.lastMonth;
		},
		ariaLabelForButtonNextMonth() {
			return this.currentLanguage.buttons.nextMonth;
		},
		ariaLabelForButtonNextYear() {
			return this.panel === "YEAR" ? this.currentLanguage.buttons.nextYears : this.currentLanguage.buttons.nextYear;
		},
		ariaLabelForButtonCurrentMonth() {
			return this.currentLanguage.buttons.toMonthsView;
		},
		ariaLabelForButtonCurrentYear() {
			return this.currentLanguage.buttons.toYearsView;
		},
		ariaLabelForButtonToDays() {
			return this.currentLanguage.buttons.toDaysView;
		},
		isRange() {
			return !!this.range;
		},
		isButtonsPrevVisible() {
			return !(this.isRange && this.index === 1 && this.panel === "DATE");
		},
		isButtonsNextVisible() {
			return !(this.isRange && this.index === 0 && this.panel === "DATE");
		},
		isButtonPrevYearVisible() {
			return this.panel !== "TIME" && this.isButtonsPrevVisible;
		},
		isButtonPrevMonthVisible() {
			return this.panel === "DATE" && this.isButtonsPrevVisible;
		},
		isButtonNextYearVisible() {
			return this.panel !== "TIME" && this.isButtonsNextVisible;
		},
		isButtonNextMonthVisible() {
			return this.panel === "DATE" && this.isButtonsNextVisible;
		}
	},
	watch: {
		value: { handler(e) {
			this.isRange || this.updateNow(e);
		} },
		now: { handler: "syncRangeSibling" },
		defaultValue: { handler: "updateNow" },
		visible: {
			immediate: !0,
			handler: "init"
		},
		panel: { handler: "handelPanelChange" }
	},
	mounted() {
		if (this.isRange && this.index === 1) {
			let e = this.getSibling();
			e && this.updateNow(new Date(e.calendarYear, e.calendarMonth + 1));
		}
	},
	beforeUnmount() {
		this.destroyListenerForPressTabButton(), this.destroyListenerForPressEscapeButton();
	},
	methods: {
		handelPanelChange(e) {
			e === "YEAR" ? this.firstYear = Math.floor(this.calendarYear / 10) * 10 : e === "TIME" && this.$nextTick().then(() => {
				let e = this.$el.querySelectorAll(".a_datepicker__panel_time .a_datepicker__time_list");
				for (let t = 0, n = e.length; t < n; t++) {
					let n = e[t];
					u(n, n.querySelector(".actived"));
				}
			});
		},
		init(e) {
			if (e) {
				let e = this.type;
				e === "month" ? this.showPanelMonth() : e === "year" ? this.showPanelYear() : e === "time" ? this.showPanelTime() : this.showPanelDate(), this.setListenerForPressEscapeButton();
			} else this.showPanelNone(), this.updateNow(this.value), this.destroyListenerForPressEscapeButton();
			this.emitEventBusDestroyAllListenerForPressButtonsForPanels();
		},
		updateNow(e) {
			this.now = this.getNow(e);
		},
		syncRangeSibling() {
			if (!this.isRange) return;
			let e = this.getSibling();
			if (!e) return;
			let t = new Date(this.calendarYear, this.calendarMonth + (this.index === 0 ? 1 : -1)).getTime();
			e.now !== t && e.updateNow(t);
		},
		getCriticalTime(e) {
			if (!e) return null;
			let t = new Date(e);
			return this.type === "year" ? new Date(t.getFullYear(), 0).getTime() : this.type === "month" ? new Date(t.getFullYear(), t.getMonth()).getTime() : this.type === "date" ? t.setHours(0, 0, 0, 0) : t.getTime();
		},
		inBefore(e, t) {
			return t === void 0 && (t = this.startAt), this.minDateTime && e < this.minDateTime || t && e < this.getCriticalTime(t);
		},
		inAfter(e, t) {
			return t === void 0 && (t = this.endAt), this.maxDateTime && e > this.maxDateTime || t && e > this.getCriticalTime(t);
		},
		inDisabledDays(e) {
			return Array.isArray(this.disabledDays) ? this.disabledDays.some((t) => this.getCriticalTime(t) === e) : typeof this.disabledDays == "function" && this.disabledDays(new Date(e));
		},
		isDisabledYear(e) {
			let t = new Date(e, 0).getTime(), n = new Date(e + 1, 0).getTime() - 1;
			return this.inBefore(n) || this.inAfter(t) || this.type === "year" && this.inDisabledDays(t);
		},
		isDisabledMonth(e) {
			let t = new Date(this.calendarYear, e).getTime(), n = new Date(this.calendarYear, e + 1).getTime() - 1;
			return this.inBefore(n) || this.inAfter(t) || this.type === "month" && this.inDisabledDays(t);
		},
		isDisabledDate(e) {
			let t = new Date(e).getTime(), n = new Date(e).setHours(23, 59, 59, 999);
			return this.inBefore(n) || this.inAfter(t) || this.inDisabledDays(t);
		},
		isDisabledTime(e, t, n) {
			let r = new Date(e).getTime();
			return this.inBefore(r, t) || this.inAfter(r, n) || this.inDisabledDays(r);
		},
		selectDate(e) {
			if (this.type === "datetime") {
				let t = new Date(e);
				n(this.value) && t.setHours(this.value.getHours(), this.value.getMinutes(), this.value.getSeconds()), t = this.normalizeTimeByPrecision(t), this.isDisabledTime(t) && (t.setHours(0, 0, 0, 0), this.notBefore && t.getTime() < new Date(this.notBefore).getTime() && (t = new Date(this.notBefore)), this.startAt && t.getTime() < new Date(this.startAt).getTime() && (t = new Date(this.startAt))), this.selectTime(t, !1, !0), this.showPanelTime();
			} else this.$emit("selectDate", e);
		},
		normalizeTimeByPrecision(e) {
			let t = new Date(e);
			return this.timePrecisionLocal === "hour" ? t.setMinutes(0, 0, 0) : this.timePrecisionLocal === "minute" && t.setSeconds(0, 0), t;
		},
		selectYear({ year: e, isButtonClick: t }) {
			if (this.changeCalendarYear(e), this.type.toLowerCase() === "year") return this.selectDate(new Date(this.now));
			this.showPanelMonth(), t && this.setFocusToActivePanel();
		},
		selectMonth({ month: e, isButtonClick: t }) {
			if (this.changeCalendarMonth(e), this.type.toLowerCase() === "month") return this.selectDate(new Date(this.now));
			this.showPanelDate(), t && this.setFocusToActivePanel();
		},
		selectTime(e, t = !1, n = !1) {
			this.$emit("selectTime", e, t, n);
		},
		changeCalendarYear(e) {
			this.updateNow(new Date(e, this.calendarMonth));
		},
		changeCalendarMonth(e) {
			this.updateNow(new Date(this.calendarYear, e));
		},
		getSibling() {
			let e = [this.$parent.$refs.calendarPanelRef];
			this.$parent.$refs.calendarPanel2Ref && e.push(this.$parent.$refs.calendarPanel2Ref);
			let t = e.filter((e) => e.$options.name === this.$options.name);
			return t[t.indexOf(this) ^ 1];
		},
		handleIconMonth(e) {
			let t = this.calendarMonth;
			this.changeCalendarMonth(t + e), this.$parent.$emit("changeCalendarMonth", {
				month: t,
				flag: e,
				vm: this,
				sibling: this.getSibling()
			});
		},
		handleIconYear(e) {
			if (this.panel === "YEAR") this.changePanelYears(e);
			else {
				let t = this.calendarYear;
				this.changeCalendarYear(t + e), this.$parent.$emit("changeCalendarYear", {
					year: t,
					flag: e,
					vm: this,
					sibling: this.getSibling()
				});
			}
		},
		handleBtnYear(e) {
			e.stopPropagation(), this.showPanelYear(), this.isWorkWithKeyboard && this.setFocusToActivePanel();
		},
		handleBtnMonth(e) {
			e.stopPropagation(), this.showPanelMonth(), this.isWorkWithKeyboard && this.setFocusToActivePanel();
		},
		handleTimeHeader(e) {
			e.stopPropagation(), this.type !== "time" && (this.showPanelDate(), this.isWorkWithKeyboard && this.setFocusToActivePanel());
		},
		changePanelYears(e) {
			this.firstYear += e * 10;
		},
		showPanelNone() {
			this.panel = "NONE", this.isFocusPanelChild = !1, this.destroyListenerForPressTabButton(), this.emitEventBusDestroyAllListenerForPressButtonsForPanels(), this.setWorkWithoutKeyboard();
		},
		showPanelTime() {
			this.panel = "TIME";
		},
		showPanelDate() {
			this.panel = "DATE";
		},
		showPanelYear() {
			this.panel = "YEAR";
		},
		showPanelMonth() {
			this.panel = "MONTH";
		},
		setFocusToActivePanelFromParent() {
			this.setWorkWithKeyboard(), this.setFocusToActivePanel(), this.setListenerForPressTabButton();
		},
		setFocusToActivePanel() {
			this.isFocusPanelChild = !0, this.setFocusToActiveElementInChild();
		},
		removeFocusFromActivePanel() {
			this.isFocusPanelChild && (this.isFocusPanelChild = !1, this.emitEventBusDestroyAllListenerForPressButtonsForPanels());
		},
		setFocusToActiveElementInChild() {
			this.panel === "DATE" ? this.$refs?.panelDate?.setFocusToActiveDay() : this.panel === "TIME" ? this.$refs?.panelTime?.setFocusToActiveTime() : this.panel === "YEAR" ? this.$refs?.panelYear?.setFocusToActiveYear() : this.panel === "MONTH" && this.$refs?.panelMonth?.setFocusToActiveMonth();
		},
		setListenerForPressTabButton() {
			document.addEventListener("keydown", this.pressTabButton);
		},
		destroyListenerForPressTabButton() {
			document.removeEventListener("keydown", this.pressTabButton);
		},
		pressTabButton(t) {
			t.keyCode === e.tab && (this.trapFocus(t), this.stopCurrentEvent(t));
		},
		trapFocus(e) {
			let t = this.$el.querySelectorAll(".a_datepicker__calendar__tab");
			if (t.length <= 1) return;
			let n = !1, r = !1;
			f(t, (i, a) => {
				if (document.activeElement === i) return e.shiftKey ? a === 0 ? (t[t.length - 1].focus(), r = !0) : t[a - 1].focus() : (a === t.length - 1 ? t[0].focus() : t[a + 1].focus(), a === t.length - 2 && (r = !0)), n = !0, !1;
			}), n || (e.shiftKey ? t[t.length - 2].focus() : t[0].focus()), r ? this.setFocusToActivePanel() : this.removeFocusFromActivePanel();
		},
		setWorkWithKeyboard() {
			this.isWorkWithKeyboard = !0;
		},
		setWorkWithoutKeyboard() {
			this.isWorkWithKeyboard = !1;
		},
		setListenerForPressEscapeButton() {
			document.addEventListener("keydown", this.pressEscapeButton);
		},
		destroyListenerForPressEscapeButton() {
			document.removeEventListener("keydown", this.pressEscapeButton);
		},
		pressEscapeButton(t) {
			t.keyCode === e.escape && this.$emit("closePopup", !0);
		}
	},
	render() {
		return d("div", {
			class: ["a_datepicker__calendar", `a_datepicker__calendar_${this.panel.toLowerCase()}`],
			role: "region",
			"aria-labelledby": this.idForHeaderParent,
			onClick: (e) => e.stopPropagation()
		}, [
			d("div", {
				id: this.idForHeaderParent,
				class: "a_sr_only"
			}, [d("div", {
				id: this.idForHeader,
				"aria-live": "polite"
			}, [
				this.panel === "DATE" && d("span", null, this.months[this.calendarMonth]),
				(this.panel === "DATE" || this.panel === "MONTH") && d("span", null, this.calendarYear),
				this.panel === "YEAR" && d("span", null, this.yearHeader),
				this.panel === "TIME" && d("span", null, this.timeHeader)
			]), d("div", null, this.suffixForHeader)]),
			d("div", { class: "a_datepicker__calendar__header" }, [
				d("div", null, [this.isButtonPrevYearVisible && d("button", {
					class: "a_datepicker__icon_last_year a_datepicker__calendar__tab",
					type: "button",
					"aria-label": this.ariaLabelForButtonLastYear,
					innerHTML: "&laquo;",
					onClick: (e) => {
						e.stopPropagation(), this.handleIconYear(-1);
					}
				}), this.isButtonPrevMonthVisible && d("button", {
					class: "a_datepicker__icon_last_month a_datepicker__calendar__tab",
					type: "button",
					"aria-label": this.ariaLabelForButtonLastMonth,
					innerHTML: "&lsaquo;",
					onClick: (e) => {
						e.stopPropagation(), this.handleIconMonth(-1);
					}
				})]),
				d("div", null, [
					this.panel === "DATE" && d("button", {
						class: "a_datepicker__current_month a_datepicker__calendar__tab",
						type: "button",
						"aria-label": this.ariaLabelForButtonCurrentMonth,
						onClick: this.handleBtnMonth
					}, this.months[this.calendarMonth]),
					(this.panel === "DATE" || this.panel === "MONTH") && d("button", {
						class: "a_datepicker__current_year a_datepicker__calendar__tab",
						type: "button",
						"aria-label": this.ariaLabelForButtonCurrentYear,
						onClick: this.handleBtnYear
					}, this.calendarYear),
					this.panel === "YEAR" && d("span", { class: "a_datepicker__current_year" }, this.yearHeader),
					this.panel === "TIME" && d("span", null, [this.type === "time" ? d("span", { class: "a_datepicker__time_header" }, this.timeHeader) : d("button", {
						class: "a_datepicker__time_header a_datepicker__calendar__tab",
						type: "button",
						"aria-label": this.ariaLabelForButtonToDays,
						onClick: this.handleTimeHeader
					}, this.timeHeader)])
				]),
				d("div", null, [this.isButtonNextMonthVisible && d("button", {
					class: "a_datepicker__icon_next_month a_datepicker__calendar__tab",
					type: "button",
					"aria-label": this.ariaLabelForButtonNextMonth,
					innerHTML: "&rsaquo;",
					onClick: (e) => {
						e.stopPropagation(), this.handleIconMonth(1);
					}
				}), this.isButtonNextYearVisible && d("button", {
					class: "a_datepicker__icon_next_year a_datepicker__calendar__tab",
					type: "button",
					"aria-label": this.ariaLabelForButtonNextYear,
					innerHTML: "&raquo;",
					onClick: (e) => {
						e.stopPropagation(), this.handleIconYear(1);
					}
				})])
			]),
			d("div", { class: "a_datepicker__calendar__content" }, [
				d(i, {
					ref: "panelDate",
					id: this.id,
					calendarMonth: this.calendarMonth,
					calendarYear: this.calendarYear,
					class: {
						a_datepicker__panel_focus: this.isFocusPanelChild,
						a_datepicker__calendar__tab: this.panel === "DATE"
					},
					currentLanguage: this.currentLanguage,
					dateFormat: this.dateFormat,
					locale: this.locale,
					disabledDate: this.isDisabledDate,
					endAt: this.endAt,
					firstDayOfWeek: this.firstDayOfWeek,
					range: this.range,
					rangeHover: this.rangeHover,
					startAt: this.startAt,
					startDate: this.startDate,
					style: this.panel === "DATE" ? "" : "display: none;",
					tabindex: 0,
					value: this.value,
					onSelect: this.selectDate,
					onHandleIconMonth: this.handleIconMonth,
					onHoverDate: (e) => this.$emit("hoverDate", e)
				}),
				d(s, {
					ref: "panelYear",
					id: this.id,
					style: this.panel === "YEAR" ? "" : "display: none;",
					class: {
						a_datepicker__panel_focus: this.isFocusPanelChild,
						a_datepicker__calendar__tab: this.panel === "YEAR"
					},
					value: this.value,
					disabledYear: this.isDisabledYear,
					firstYear: this.firstYear,
					onSelect: this.selectYear,
					onHandleIconYear: this.handleIconYear
				}),
				d(a, {
					ref: "panelMonth",
					id: this.id,
					style: this.panel === "MONTH" ? "" : "display: none;",
					class: {
						a_datepicker__panel_focus: this.isFocusPanelChild,
						a_datepicker__calendar__tab: this.panel === "MONTH"
					},
					value: this.value,
					disabledMonth: this.isDisabledMonth,
					calendarYear: this.calendarYear,
					currentLanguage: this.currentLanguage,
					onSelect: this.selectMonth,
					onHandleIconYear: this.handleIconYear
				}),
				d(o, {
					ref: "panelTime",
					id: this.id,
					style: this.panel === "TIME" ? "" : "display: none;",
					class: {
						a_datepicker__panel_focus: this.isFocusPanelChild,
						a_datepicker__calendar__tab: this.panel === "TIME"
					},
					minuteStep: this.minuteStep,
					timePrecision: this.timePrecision,
					value: this.value,
					disabledTime: this.isDisabledTime,
					timeType: this.timeType,
					currentLanguage: this.currentLanguage,
					onSelect: this.selectTime
				})
			])
		]);
	}
};
//#endregion
export { p as default };
