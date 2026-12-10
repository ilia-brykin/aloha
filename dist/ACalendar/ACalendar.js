import e from "../AButton/AButton.js";
import t from "./ACalendarPopover/ACalendarPopover.js";
import n from "../AIcon/AIcon.js";
import r from "../ALoading/ALoading.js";
import i from "../ASkeleton/ASkeletonItem/ASkeletonItem.js";
import { getWeekNumber as a } from "./utils/utils.js";
import o from "./compositionAPI/AgendaAPI.js";
import s from "./compositionAPI/ClickAPI.js";
import c from "./compositionAPI/DisabledAPI.js";
import l from "./compositionAPI/DragAPI.js";
import u from "./compositionAPI/EventsAPI.js";
import ee from "./compositionAPI/ExportAPI.js";
import te from "./compositionAPI/FocusAPI.js";
import ne from "./compositionAPI/KeyboardEventAPI.js";
import re from "./compositionAPI/PeriodAPI.js";
import ie from "./compositionAPI/PopoverAPI.js";
import ae from "./compositionAPI/ResizeAPI.js";
import d from "./compositionAPI/SelectAPI.js";
import f from "./compositionAPI/TextsAPI.js";
import p from "./compositionAPI/WeekViewAPI.js";
import { ChevronLeft as m, ChevronRight as h } from "./utils/icons.js";
import { CALENDAR_VIEWS as g, CALENDAR_VIEWS_DEFAULT as _ } from "./const/index.js";
import { getPropDefault as v } from "../plugins/AComponentsPlugin.js";
import { getSkeletonProps as y, isSkeleton as b } from "../ASkeleton/utils/renderSkeleton.js";
import { h as x } from "vue";
import { uniqueId as S } from "lodash-es";
// src/ACalendar/ACalendar.js
var C = {
	name: "ACalendar",
	props: {
		colorDefault: {
			type: String,
			required: !1,
			default: "primary"
		},
		disabledDates: {
			type: [Array, Function],
			required: !1,
			default: void 0
		},
		events: {
			type: Array,
			required: !1,
			default: () => []
		},
		locale: {
			type: String,
			required: !1,
			default: void 0
		},
		firstDayOfWeek: {
			type: Number,
			required: !1,
			default: () => v({
				componentName: "ACalendar",
				propName: "firstDayOfWeek",
				defaultValue: v({
					componentName: "ADatepicker",
					propName: "firstDayOfWeek",
					defaultValue: 1
				})
			}),
			validator: (e) => e >= 0 && e <= 6
		},
		hourEnd: {
			type: Number,
			required: !1,
			default: 24,
			validator: (e) => e >= 1 && e <= 24
		},
		hourStart: {
			type: Number,
			required: !1,
			default: 0,
			validator: (e) => e >= 0 && e <= 23
		},
		id: {
			type: String,
			required: !1,
			default: () => S("a_calendar_")
		},
		isDraggable: {
			type: [Boolean, Function],
			required: !1,
			default: !1
		},
		isEventPopover: {
			type: Boolean,
			required: !1
		},
		isLoading: {
			type: Boolean,
			required: !1
		},
		isRangeSelectable: {
			type: Boolean,
			required: !1
		},
		isResizable: {
			type: [Boolean, Function],
			required: !1,
			default: !1
		},
		isWeekNumbers: {
			type: Boolean,
			required: !1
		},
		keyColor: {
			type: [String, Function],
			required: !1,
			default: "color"
		},
		keyDescription: {
			type: [String, Function],
			required: !1,
			default: "description"
		},
		keyEnd: {
			type: [String, Function],
			required: !1,
			default: "end"
		},
		keyId: {
			type: [String, Function],
			required: !1,
			default: "id"
		},
		keyIsAllDay: {
			type: [String, Function],
			required: !1,
			default: "isAllDay"
		},
		keyLabel: {
			type: [String, Function],
			required: !1,
			default: "label"
		},
		keyLocation: {
			type: [String, Function],
			required: !1,
			default: "location"
		},
		keyRecurrence: {
			type: [String, Function],
			required: !1,
			default: "recurrence"
		},
		keyStart: {
			type: [String, Function],
			required: !1,
			default: "start"
		},
		keyStatus: {
			type: [String, Function],
			required: !1,
			default: "status"
		},
		maxDate: {
			type: [
				String,
				Date,
				Number
			],
			required: !1,
			default: void 0
		},
		maxEventsPerDay: {
			type: Number,
			required: !1,
			default: 3
		},
		minDate: {
			type: [
				String,
				Date,
				Number
			],
			required: !1,
			default: void 0
		},
		modelValue: {
			type: [
				String,
				Date,
				Number
			],
			required: !1,
			default: void 0
		},
		scrollToHour: {
			type: Number,
			required: !1,
			default: 8
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => v({
				componentName: "ACalendar",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		timeStep: {
			type: Number,
			required: !1,
			default: 30
		},
		view: {
			type: String,
			required: !1,
			default: "month",
			validator: (e) => g.indexOf(e) !== -1
		},
		views: {
			type: Array,
			required: !1,
			default: () => _,
			validator: (e) => e.every((e) => g.indexOf(e) !== -1)
		},
		workingHours: {
			type: Object,
			required: !1,
			default: void 0
		},
		workWeekDays: {
			type: Array,
			required: !1,
			default: () => [
				1,
				2,
				3,
				4,
				5
			]
		}
	},
	emits: [
		"day-click",
		"day-select",
		"event-click",
		"event-drop",
		"event-resize",
		"more-click",
		"range-change",
		"time-click",
		"time-select",
		"update:modelValue",
		"update:view"
	],
	setup(e, { emit: t, expose: n }) {
		let { changeView: r, focusableDayKeys: i, goToDate: a, goToNext: m, goToPrevious: h, goToToday: g, isAgendaView: _, isDayVisible: v, isTimeGridView: y, modelValueKey: b, range: x, title: S, viewLocal: C, agendaDays: w, timeGridDays: T, timeGridWeekdays: E, weekdays: D, weeks: O } = re(e, { emit: t }), { isDayDisabled: k } = c(e), { eventsNormalized: A, getEventColorAttributes: j, getEventsForDay: M, keys: N, weeksWithEvents: P } = u(e, {
			range: x,
			weeks: O
		}), { closePopover: F, openPopover: I, popover: L } = ie(e, { eventsNormalized: A }), { agendaGroups: R } = o(e, {
			agendaDays: w,
			getEventsForDay: M
		}), { getMinutesAtY: z, getTimedStyle: B, getWorkingHoursStyle: V, hours: H, minuteEnd: U, minuteStart: W, minutesCount: G, nowStyle: K, onClickTime: q, setTimeScrollElement: J, timeStepLocal: Y, weekView: oe } = p(e, {
			emit: t,
			eventsNormalized: A,
			isDayDisabled: k,
			isTimeGridView: y,
			timeGridDays: T
		}), { getTimedItemWithPreview: se, isEventResizable: X, resizePreview: ce, startResize: le } = ae(e, {
			emit: t,
			isDayDisabled: k,
			minuteEnd: U,
			minuteStart: W,
			minutesCount: G,
			timeStepLocal: Y
		}), { daySelection: ue, isDayInSelection: de, onPointerdownDay: fe, onPointerdownTime: pe, timeSelection: me } = d(e, {
			emit: t,
			isDayDisabled: k,
			minuteEnd: U,
			minuteStart: W,
			minutesCount: G,
			timeStepLocal: Y
		}), { draggingKey: he, dropPreview: ge, dropTargetKey: _e, isEventDraggable: Z, onPointerdownEvent: ve } = l(e, {
			emit: t,
			getMinutesAtY: z,
			isDayDisabled: k,
			minuteStart: W,
			minutesCount: G
		}), { focusDay: ye, onFocusDay: be, onKeydownDay: xe, setDayElement: Se, tabbableKey: Ce } = te(e, {
			focusableDayKeys: i,
			goToDate: a,
			isDayVisible: v,
			isTimeGridView: y,
			modelValueKey: b
		}), { onClickDay: we, onClickEvent: Te, onClickMore: Ee } = s(e, {
			emit: t,
			getEventsForDay: M,
			goToDate: a,
			isDayDisabled: k,
			openPopover: I
		}), { getPopoverTimeText: Q, getAgendaDayText: De, getAgendaTimeText: $, getDayAriaLabel: Oe, getEventAriaLabel: ke, getEventTimeRangeText: Ae, getEventTimeText: je, getHourText: Me, getMoreText: Ne, getText: Pe } = f(e), { downloadIcs: Fe, getIcs: Ie } = ee(e, { keys: N }), { liveText: Le, onKeydownEvent: Re } = ne(e, {
			emit: t,
			getPopoverTimeText: Q,
			goToDate: a,
			isDayDisabled: k,
			isEventDraggable: Z,
			isEventResizable: X,
			range: x,
			timeStepLocal: Y
		});
		return n({
			changeView: r,
			closePopover: F,
			downloadIcs: Fe,
			getIcs: Ie,
			focusDay: ye,
			goToDate: a,
			goToNext: m,
			goToPrevious: h,
			goToToday: g,
			goToNextMonth: m,
			goToPreviousMonth: h
		}), {
			agendaGroups: R,
			changeView: r,
			closePopover: F,
			daySelection: ue,
			draggingKey: he,
			dropPreview: ge,
			dropTargetKey: _e,
			getAgendaDayText: De,
			getAgendaTimeText: $,
			getDayAriaLabel: Oe,
			getEventAriaLabel: ke,
			getEventColorAttributes: j,
			getPopoverTimeText: Q,
			getEventsForDay: M,
			getEventTimeRangeText: Ae,
			getEventTimeText: je,
			getHourText: Me,
			getMoreText: Ne,
			getText: Pe,
			getTimedItemWithPreview: se,
			getTimedStyle: B,
			getWorkingHoursStyle: V,
			goToNext: m,
			goToPrevious: h,
			goToToday: g,
			hours: H,
			isAgendaView: _,
			isDayDisabled: k,
			isDayInSelection: de,
			isEventDraggable: Z,
			isEventResizable: X,
			isTimeGridView: y,
			liveText: Le,
			modelValueKey: b,
			nowStyle: K,
			onClickDay: we,
			onClickEvent: Te,
			onClickMore: Ee,
			onClickTime: q,
			onFocusDay: be,
			onKeydownDay: xe,
			onKeydownEvent: Re,
			onPointerdownDay: fe,
			onPointerdownEvent: ve,
			onPointerdownTime: pe,
			popover: L,
			range: x,
			resizePreview: ce,
			setDayElement: Se,
			setTimeScrollElement: J,
			startResize: le,
			tabbableKey: Ce,
			timeGridWeekdays: E,
			timeSelection: me,
			title: S,
			viewLocal: C,
			weekdays: D,
			weeksWithEvents: P,
			weekView: oe
		};
	},
	methods: {
		renderHeader() {
			if (this.$slots.header) return this.$slots.header({
				title: this.title,
				range: this.range,
				view: this.viewLocal,
				views: this.views,
				changeView: this.changeView,
				goToNext: this.goToNext,
				goToPrevious: this.goToPrevious,
				goToToday: this.goToToday,
				goToNextMonth: this.goToNext,
				goToPreviousMonth: this.goToPrevious
			});
			let t = {
				workweek: "WEEK",
				agenda: "MONTH"
			}[this.viewLocal] || this.viewLocal.toUpperCase(), n = `_A_CALENDAR_PREVIOUS_${t}_`, r = `_A_CALENDAR_NEXT_${t}_`;
			return x("div", { class: "a_calendar__header" }, [x("div", {
				id: `${this.id}_title`,
				class: "a_calendar__title",
				"aria-live": "polite"
			}, this.title), x("div", { class: "a_calendar__header_actions" }, [
				this.views.length > 1 && x("div", {
					class: "a_calendar__views",
					role: "group",
					"aria-label": this.getText("_A_CALENDAR_VIEW_")
				}, this.views.map((t) => x(e, {
					key: t,
					class: ["a_btn a_btn_small", this.viewLocal === t ? "a_btn_secondary" : "a_btn_outline_secondary"],
					text: `_A_CALENDAR_VIEW_${t.toUpperCase()}_`,
					type: "button",
					attributes: { "aria-pressed": this.viewLocal === t ? "true" : "false" },
					onClick: () => this.changeView(t)
				}))),
				x(e, {
					class: "a_btn a_btn_outline_secondary a_btn_small",
					iconLeft: m,
					textScreenReader: n,
					title: n,
					type: "button",
					onClick: this.goToPrevious
				}),
				x(e, {
					class: "a_btn a_btn_outline_secondary a_btn_small",
					text: "_A_CALENDAR_TODAY_",
					type: "button",
					onClick: this.goToToday
				}),
				x(e, {
					class: "a_btn a_btn_outline_secondary a_btn_small",
					iconLeft: h,
					textScreenReader: r,
					title: r,
					type: "button",
					onClick: this.goToNext
				})
			])]);
		},
		getDragAttributes(e, { dayKeys: t, isTimed: n = !1 }) {
			return this.isEventDraggable(e) ? { onPointerdown: (r) => this.onPointerdownEvent({
				event: e,
				dayKeys: t,
				isTimed: n,
				$event: r
			}) } : {};
		},
		getEventKeyboardAttributes(e, { isTimed: t = !1 } = {}) {
			let n = this.isEventDraggable(e), r = this.isEventResizable(e), i = [...n ? [
				"Alt+ArrowLeft",
				"Alt+ArrowRight",
				"Alt+ArrowUp",
				"Alt+ArrowDown"
			] : [], ...r ? t ? ["Alt+Shift+ArrowUp", "Alt+Shift+ArrowDown"] : ["Alt+Shift+ArrowLeft", "Alt+Shift+ArrowRight"] : []];
			return {
				"data-calendar-event-key": e.key,
				"data-calendar-event-base": e.baseKey,
				"aria-keyshortcuts": i.length ? i.join(" ") : void 0,
				"aria-describedby": i.length ? `${this.id}_keyboard` : void 0,
				onKeydown: (n) => this.onKeydownEvent({
					event: e,
					isTimed: t,
					$event: n
				})
			};
		},
		renderResizeHandle(e, t, n) {
			return this.isEventResizable(e) ? x("span", {
				class: [
					"a_calendar__resize_handle",
					`a_calendar__resize_handle_${t}`,
					`a_calendar__resize_handle_${n}`
				],
				"aria-hidden": "true",
				onPointerdown: (r) => this.startResize({
					event: e,
					mode: t,
					edge: n,
					$event: r
				})
			}) : null;
		},
		isDayTarget(e) {
			return this.dropTargetKey === e.key || this.resizePreview?.dayKey === e.key || this.isDayInSelection(e);
		},
		getDropDayAttributes(e) {
			return {
				"data-calendar-day": e.key,
				onPointerdown: (t) => this.onPointerdownDay({
					day: e,
					$event: t
				})
			};
		},
		renderDay(e, t, { className: n = "a_calendar__day", gridColumn: r = t + 1, content: i } = {}) {
			let a = e.key === this.modelValueKey, o = this.isDayDisabled(e.key);
			return x("button", {
				key: e.key,
				ref: (t) => this.setDayElement(e.key, t),
				type: "button",
				class: [n, {
					a_calendar__day_other_month: !e.isCurrentMonth,
					a_calendar__day_selected: a,
					a_calendar__day_today: e.isToday,
					a_calendar__day_weekend: e.isWeekend,
					a_calendar__day_disabled: o,
					a_calendar__drop_target: this.isDayTarget(e)
				}],
				style: { gridColumn: r },
				...this.getDropDayAttributes(e),
				tabindex: e.key === this.tabbableKey ? 0 : -1,
				"aria-label": this.getDayAriaLabel(e, { isDisabled: o }),
				"aria-pressed": a ? "true" : "false",
				"aria-disabled": o ? "true" : void 0,
				"aria-current": e.isToday ? "date" : void 0,
				onClick: (t) => this.onClickDay({
					day: e,
					$event: t
				}),
				onFocus: () => this.onFocusDay({ day: e }),
				onKeydown: (t) => this.onKeydownDay({
					day: e,
					$event: t
				})
			}, this.$slots.day ? this.$slots.day({
				day: e,
				events: this.getEventsForDay(e.key).map((e) => e.item)
			}) : i || x("span", { class: "a_calendar__day_number" }, e.day));
		},
		renderEventContent({ event: e, isStart: t = !0, isEnd: r = !0, time: i }) {
			return this.$slots.event ? this.$slots.event({
				event: e.item,
				start: e.start,
				end: e.end,
				isStart: t,
				isEnd: r,
				isRecurring: !!e.isRecurring
			}) : [
				e.isRecurring && x(n, {
					class: "a_calendar__event_recurring",
					icon: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n  <path d=\"M11 5.466V4H5a4 4 0 0 0-3.584 5.777.5.5 0 1 1-.896.446A5 5 0 0 1 5 3h6V1.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384l-2.36 1.966a.25.25 0 0 1-.41-.192m3.81.086a.5.5 0 0 1 .67.225A5 5 0 0 1 11 13H5v1.466a.25.25 0 0 1-.41.192l-2.36-1.966a.25.25 0 0 1 0-.384l2.36-1.966a.25.25 0 0 1 .41.192V12h6a4 4 0 0 0 3.585-5.777.5.5 0 0 1 .225-.67Z\"/>\n</svg>",
					"aria-hidden": "true"
				}),
				i && x("span", { class: "a_calendar__event_time" }, i),
				x("span", { class: "a_calendar__event_label" }, e.label)
			];
		},
		renderEvent(e, { days: t, gridColumnOffset: n = 0 }) {
			let r = e.event, i = this.getEventColorAttributes(r);
			return x("button", {
				key: `${r.key}_${e.start}`,
				type: "button",
				class: [
					"a_calendar__event",
					i.class,
					r.status && `a_calendar__event_${r.status}`,
					{
						a_calendar__event_continues_before: !e.isStart,
						a_calendar__event_continues_after: !e.isEnd,
						a_calendar__event_dragging: this.draggingKey === r.key,
						a_calendar__event_draggable: this.isEventDraggable(r)
					}
				],
				style: {
					gridColumn: `${e.start + 1 + n} / span ${e.span}`,
					gridRow: e.lane + 2,
					...i.style
				},
				title: this.getEventAriaLabel(r),
				"aria-label": this.getEventAriaLabel(r),
				...this.getDragAttributes(r, { dayKeys: t.slice(e.start, e.start + e.span).map((e) => e.key) }),
				...this.getEventKeyboardAttributes(r),
				onClick: (e) => this.onClickEvent({
					event: r,
					$event: e
				})
			}, [
				this.renderEventContent({
					event: r,
					isStart: e.isStart,
					isEnd: e.isEnd,
					time: e.isStart ? this.getEventTimeText(r) : ""
				}),
				e.isStart && this.renderResizeHandle(r, "day", "start"),
				e.isEnd && this.renderResizeHandle(r, "day", "end")
			]);
		},
		renderMore(e, t, n, { count: r = e.hiddenCount, gridColumnOffset: i = 0 } = {}) {
			return x("button", {
				key: `more_${e.key}`,
				type: "button",
				class: "a_calendar__more",
				style: {
					gridColumn: t + 1 + i,
					gridRow: n + 2
				},
				onClick: (t) => this.onClickMore({
					day: e,
					$event: t
				})
			}, this.getMoreText(r));
		},
		renderWeekNumber(e, { className: t, style: n } = {}) {
			let r = a(e);
			return x("div", {
				key: `week_number_${e[0]?.key}`,
				class: ["a_calendar__week_number", t],
				style: n,
				title: this.getText("_A_CALENDAR_WEEK_NUMBER_{{week}}_", { week: r }),
				"aria-hidden": "true"
			}, `${this.getText("_A_CALENDAR_WEEK_NUMBER_SHORT_")} ${r}`);
		},
		renderMonth() {
			let e = +!!this.isWeekNumbers;
			return x("div", {
				class: "a_calendar__month",
				role: "group",
				"aria-labelledby": this.$slots.header ? void 0 : `${this.id}_title`
			}, [x("div", {
				class: "a_calendar__weekdays",
				"aria-hidden": "true"
			}, [this.isWeekNumbers && x("div", { class: "a_calendar__weekday a_calendar__week_number_head" }, this.getText("_A_CALENDAR_WEEK_NUMBER_SHORT_")), ...this.weekdays.map((e) => x("div", {
				class: ["a_calendar__weekday", { a_calendar__weekday_weekend: e.isWeekend }],
				title: e.long
			}, e.short))]), ...this.weeksWithEvents.map((t) => x("div", {
				key: t.key,
				class: "a_calendar__week",
				style: { "--a_calendar_lanes": t.lanesCount }
			}, [
				this.isWeekNumbers && this.renderWeekNumber(t.days, { style: {
					gridColumn: 1,
					gridRow: "1 / -1"
				} }),
				...t.days.map((t, n) => this.renderDay(t, n, { gridColumn: n + 1 + e })),
				...t.segments.map((n) => this.renderEvent(n, {
					days: t.days,
					gridColumnOffset: e
				})),
				...t.days.map((n, r) => n.hiddenCount > 0 ? this.renderMore(n, r, t.lanesCount, { gridColumnOffset: e }) : null)
			]))]);
		},
		renderTimedEvent(e) {
			let t = this.getTimedItemWithPreview(e), n = t.event, r = this.getEventColorAttributes(n), i = t.end - t.start <= 45;
			return x("button", {
				key: n.key,
				type: "button",
				class: [
					"a_calendar__event a_calendar__event_timed",
					r.class,
					n.status && `a_calendar__event_${n.status}`,
					{
						a_calendar__event_short: i,
						a_calendar__event_dragging: this.draggingKey === n.key,
						a_calendar__event_draggable: this.isEventDraggable(n)
					}
				],
				style: {
					...this.getTimedStyle(t),
					...r.style
				},
				title: this.getEventAriaLabel(n),
				"aria-label": this.getEventAriaLabel(n),
				...this.getDragAttributes(e.event, {
					dayKeys: [n.startDay],
					isTimed: !0
				}),
				...this.getEventKeyboardAttributes(e.event, { isTimed: !0 }),
				onClick: (t) => this.onClickEvent({
					event: e.event,
					$event: t
				})
			}, [
				this.renderEventContent({
					event: n,
					time: i ? this.getEventTimeText(n) : this.getEventTimeRangeText(n)
				}),
				this.renderResizeHandle(e.event, "time", "start"),
				this.renderResizeHandle(e.event, "time", "end")
			]);
		},
		renderPopover() {
			let e = this.popover;
			if (!e) return null;
			let n = {
				event: e.event.item,
				occurrence: e.occurrence,
				close: () => this.closePopover({ isFocusAnchor: !0 })
			};
			return x(t, {
				key: e.event.key,
				anchor: e.anchor,
				colorAttributes: this.getEventColorAttributes(e.event),
				event: e.event,
				id: `${this.id}_popover`,
				timeText: this.getPopoverTimeText(e.event),
				onClose: ({ isFocusAnchor: e }) => this.closePopover({ isFocusAnchor: e })
			}, {
				body: this.$slots.popover ? () => this.$slots.popover(n) : void 0,
				actions: this.$slots.popoverActions ? () => this.$slots.popoverActions(n) : void 0
			});
		},
		renderAgenda() {
			return x("div", {
				class: "a_calendar__agenda",
				role: "group",
				"aria-labelledby": this.$slots.header ? void 0 : `${this.id}_title`
			}, this.agendaGroups.length ? x("ul", { class: "a_calendar__agenda_list" }, this.agendaGroups.map((e) => x("li", {
				key: e.day.key,
				class: ["a_calendar__agenda_day", { a_calendar__agenda_day_today: e.day.isToday }]
			}, [x("div", {
				class: "a_calendar__agenda_date",
				"aria-current": e.day.isToday ? "date" : void 0
			}, this.getAgendaDayText(e.day)), x("ul", { class: "a_calendar__agenda_events" }, e.events.map((e) => {
				let t = this.getEventColorAttributes(e);
				return x("li", { key: e.key }, x("button", {
					type: "button",
					class: [
						"a_calendar__agenda_event",
						t.class,
						e.status && `a_calendar__event_${e.status}`
					],
					style: t.style,
					"aria-label": this.getEventAriaLabel(e),
					onClick: (t) => this.onClickEvent({
						event: e,
						$event: t
					})
				}, [
					x("span", { class: "a_calendar__agenda_time" }, this.getAgendaTimeText(e)),
					this.renderEventContent({ event: e }),
					e.location && x("span", { class: "a_calendar__agenda_location" }, e.location)
				]));
			}))]))) : x("p", { class: "a_calendar__agenda_empty" }, this.getText("_A_CALENDAR_AGENDA_EMPTY_")));
		},
		renderTimeGrid() {
			let e = this.weekView;
			return x("div", {
				class: "a_calendar__week_view",
				style: { "--a_calendar_days": e.days.length },
				role: "group",
				"aria-labelledby": this.$slots.header ? void 0 : `${this.id}_title`
			}, [
				x("div", { class: "a_calendar__week_head" }, [this.isWeekNumbers ? this.renderWeekNumber(e.days, { className: "a_calendar__gutter" }) : x("div", {
					class: "a_calendar__gutter",
					"aria-hidden": "true"
				}), ...e.days.map((e, t) => this.renderDay(e, t, {
					className: "a_calendar__week_day",
					gridColumn: t + 2,
					content: [x("span", {
						class: "a_calendar__week_day_name",
						"aria-hidden": "true"
					}, this.timeGridWeekdays[t]), x("span", { class: "a_calendar__day_number" }, e.day)]
				}))]),
				x("div", {
					class: "a_calendar__all_day",
					style: { "--a_calendar_lanes": e.allDayLanesCount }
				}, [
					x("div", { class: "a_calendar__gutter a_calendar__all_day_label" }, this.getText("_A_CALENDAR_ALL_DAY_")),
					...e.days.map((e, t) => x("div", {
						key: e.key,
						class: ["a_calendar__all_day_cell", {
							a_calendar__day_weekend: e.isWeekend,
							a_calendar__day_disabled: this.isDayDisabled(e.key),
							a_calendar__drop_target: this.isDayTarget(e)
						}],
						style: { gridColumn: t + 2 },
						"aria-hidden": "true",
						...this.getDropDayAttributes(e)
					})),
					...e.allDaySegments.map((t) => this.renderEvent(t, {
						days: e.days,
						gridColumnOffset: 1
					})),
					...e.days.map((t, n) => t.allDayHiddenCount > 0 ? this.renderMore(t, n, e.allDayLanesCount, {
						count: t.allDayHiddenCount,
						gridColumnOffset: 1
					}) : null)
				]),
				x("div", {
					ref: this.setTimeScrollElement,
					class: "a_calendar__time_scroll"
				}, [x("div", {
					class: "a_calendar__time_grid",
					style: { "--a_calendar_hours": this.hours.length }
				}, [x("div", {
					class: "a_calendar__gutter a_calendar__hours",
					"aria-hidden": "true"
				}, this.hours.map((e) => x("div", {
					key: e,
					class: "a_calendar__hour"
				}, this.getHourText(e)))), ...e.days.map((e) => x("div", {
					key: e.key,
					class: ["a_calendar__time_column", {
						a_calendar__day_weekend: e.isWeekend,
						a_calendar__day_disabled: this.isDayDisabled(e.key),
						a_calendar__time_column_working_hours: !!this.workingHours,
						a_calendar__drop_target: this.dropTargetKey === `time_${e.key}`
					}],
					style: this.getWorkingHoursStyle(e),
					"data-calendar-time-day": e.key,
					onClick: (t) => this.onClickTime({
						day: e,
						$event: t
					}),
					onPointerdown: (t) => this.onPointerdownTime({
						day: e,
						$event: t
					})
				}, [
					...e.timed.map((e) => this.renderTimedEvent(e)),
					this.dropPreview?.dayKey === e.key && x("div", {
						class: "a_calendar__drop_preview",
						style: this.dropPreview.style,
						"aria-hidden": "true"
					}, this.getEventTimeRangeText(this.dropPreview)),
					this.timeSelection?.dayKey === e.key && x("div", {
						class: "a_calendar__drop_preview a_calendar__time_selection",
						style: this.timeSelection.style,
						"aria-hidden": "true"
					}, this.getEventTimeRangeText(this.timeSelection)),
					e.isToday && this.nowStyle && x("div", {
						class: "a_calendar__now",
						style: this.nowStyle,
						"aria-hidden": "true"
					})
				]))])])
			]);
		},
		renderSkeleton() {
			let e = y(this.skeleton), t = this.isTimeGridView, n = 7;
			this.viewLocal === "day" ? n = 1 : this.viewLocal === "workweek" ? n = 5 : this.isAgendaView && (n = 1);
			let r = e.rows || (this.isAgendaView ? 6 : t ? 1 : 5), a = this.isAgendaView ? 40 : t ? 320 : 84, o = [];
			for (let e = 0; e < n * r; e += 1) o.push(x(i, {
				key: e,
				variant: "rect",
				height: a
			}));
			return x("div", {
				class: ["a_skeleton", { a_skeleton_animated: e.animated !== !1 }],
				style: {
					display: "grid",
					gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
					gap: "4px"
				}
			}, [...o, x("span", {
				class: "a_sr_only",
				role: "status"
			}, this.getText("_A_CALENDAR_LOADING_"))]);
		}
	},
	render() {
		let e;
		return e = this.isTimeGridView ? this.renderTimeGrid() : this.isAgendaView ? this.renderAgenda() : this.renderMonth(), x("div", {
			id: this.id,
			class: [
				"a_calendar",
				`a_calendar_${this.viewLocal}`,
				{
					a_calendar_dragging: this.draggingKey !== void 0,
					a_calendar_resizing: this.resizePreview !== void 0,
					a_calendar_selecting: !!(this.timeSelection || this.daySelection),
					a_calendar_week_numbers: this.isWeekNumbers
				}
			],
			"aria-busy": this.isLoading ? "true" : void 0
		}, [
			this.renderHeader(),
			x("div", { class: "a_calendar__body" }, [this.isLoading && b(this.skeleton) ? this.renderSkeleton() : x(r, {
				isLoading: this.isLoading,
				text: "_A_CALENDAR_LOADING_"
			}, () => e)]),
			this.renderPopover(),
			(this.isDraggable || this.isResizable) && x("span", {
				id: `${this.id}_keyboard`,
				class: "a_sr_only"
			}, this.getText("_A_CALENDAR_KEYBOARD_HINT_")),
			x("div", {
				class: "a_sr_only",
				"aria-live": "polite"
			}, this.liveText)
		]);
	}
};
export { C as default };
