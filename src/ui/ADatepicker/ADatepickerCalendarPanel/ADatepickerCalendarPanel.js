/* eslint vue/component-api-style: off */
import {
  h,
} from "vue";

import APanelDate from "../panel/APanelDate/APanelDate";
import APanelMonth from "../panel/APanelMonth/APanelMonth";
import APanelTime from "../panel/APanelTime/APanelTime";
import APanelYear from "../panel/APanelYear/APanelYear";

import CalendarAPI from "./compositionAPI/CalendarAPI";

import AKeysCode from "../../../const/AKeysCode";
import PanelMixin from "../mixins/PanelMixin";
import scrollIntoView from "../utils/scroll-into-view";
import {
  formatDate,
  isDateObject,
  isValidDate,
} from "../utils";
import {
  forEach,
} from "lodash-es";

// @vue/component
export default {
  name: "ADatepickerCalendarPanel",
  components: {
    APanelDate,
    APanelMonth,
    APanelTime,
    APanelYear,
  },
  mixins: [
    PanelMixin,
  ],
  props: {
    currentLanguage: {
      type: Object,
      required: true,
    },
    dateFormat: {
      type: String,
      default: "YYYY-MM-DD",
    },
    locale: {
      type: String,
      default: undefined,
    },
    defaultValue: {
      validator: function(val) {
        return isValidDate(val);
      },
      default: undefined,
    },
    disabledDays: {
      type: [Array, Function],
      default: function() {
        return [];
      },
    },
    endAt: {
      type: [String, Number, Boolean, Array, Object, Date, Function, Symbol],
      required: false,
      default: undefined,
    },
    firstDayOfWeek: {
      default: 1,
      type: Number,
      validator: val => val >= 1 && val <= 7,
    },
    focusStartDate: {
      type: Boolean,
      required: false,
    },
    id: {
      type: String,
      required: true,
    },
    index: {
      type: Number,
      default: undefined,
    },
    maxDate: {
      default: null,
      validator: function(val) {
        return !val || isValidDate(val);
      },
    },
    minDate: {
      default: null,
      validator: function(val) {
        return !val || isValidDate(val);
      },
    },
    minuteStep: {
      type: Number,
      default: 0,
      validator: val => val >= 0 && val <= 60,
    },
    timePrecision: {
      type: String,
      required: false,
      default: undefined,
      validator: value => ["hour", "minute", "second"].indexOf(value) !== -1,
    },
    // range: [start, end] of both panels, index 0 - the left month, 1 - the next month
    range: {
      type: Array,
      required: false,
      default: undefined,
    },
    // range: the day under the mouse for the preview of the range
    rangeHover: {
      type: Number,
      required: false,
      default: undefined,
    },
    startAt: {
      type: [String, Number, Boolean, Array, Object, Date, Function, Symbol],
      required: false,
      default: undefined,
    },
    startDate: {
      type: [String, Number, Boolean, Array, Object, Date, Function, Symbol],
      required: false,
      default: undefined,
    },
    type: {
      type: String,
      default: "date", // ["date", "datetime"]
    },
    value: {
      default: null,
      validator: function(val) {
        return val === null || isValidDate(val);
      },
    },
    visible: {
      type: Boolean,
      default: false,
    },
  },
  emits: [
    "closePopup",
    "hoverDate",
    "selectDate",
    "selectTime",
  ],
  setup(props) {
    const {
      calendarMonth,
      calendarYear,
      firstYear,
      getNow,
      initCalendarValues,
    } = CalendarAPI(props);

    initCalendarValues();

    return {
      calendarMonth,
      calendarYear,
      firstYear,
      getNow,
    };
  },
  data() {
    return {
      panel: "NONE",
      dates: [],
      isFocusPanelChild: false,
      isWorkWithKeyboard: false,
    };
  },
  computed: {
    now: {
      get() {
        return new Date(this.calendarYear, this.calendarMonth).getTime();
      },
      set(val) {
        const now = new Date(val);
        this.calendarYear = now.getFullYear();
        this.calendarMonth = now.getMonth();
      },
    },

    formatForTimePanel() {
      return typeof this.$parent.formatLocal === "string" ?
        this.$parent.formatLocal :
        this.$parent.format;
    },

    timeType() {
      const h = /h+/.test(this.formatForTimePanel) ? "12" : "24";
      const a = /A/.test(this.formatForTimePanel) ? "A" : "a";
      return [h, a];
    },

    timePrecisionLocal() {
      if (this.timePrecision) {
        return this.timePrecision;
      }

      return this.minuteStep === 0 ? "second" : "minute";
    },

    timeHeader() {
      if (this.type === "time") {
        return this.formatForTimePanel;
      }
      return this.value && formatDate(this.value, this.dateFormat, this.locale);
    },

    yearHeader() {
      const LAST_YEAR = this.firstYear + 9;
      return this.currentLanguage.headerYears(this.firstYear, LAST_YEAR);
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
      if (this.panel === "TIME") {
        return this.currentLanguage.placeholder.regionTime;
      }
      return this.currentLanguage.placeholder.regionDate;
    },

    idForHeaderParent() {
      return `${ this.idForHeader }_parent`;
    },

    ariaLabelForButtonLastYear() {
      if (this.panel === "YEAR") {
        return this.currentLanguage.buttons.lastYears;
      }
      return this.currentLanguage.buttons.lastYear;
    },

    ariaLabelForButtonLastMonth() {
      return this.currentLanguage.buttons.lastMonth;
    },

    ariaLabelForButtonNextMonth() {
      return this.currentLanguage.buttons.nextMonth;
    },

    ariaLabelForButtonNextYear() {
      if (this.panel === "YEAR") {
        return this.currentLanguage.buttons.nextYears;
      }
      return this.currentLanguage.buttons.nextYear;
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

    // range: the months of both panels go together, « ‹ only at the left month, › » only at the right month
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
    },
  },
  watch: {
    value: {
      // range: the months change only with the buttons (a click must not move the calendar)
      handler(value) {
        if (!this.isRange) {
          this.updateNow(value);
        }
      },
    },
    now: {
      handler: "syncRangeSibling",
    },
    defaultValue: {
      handler: "updateNow",
    },
    visible: {
      immediate: true,
      handler: "init",
    },
    panel: {
      handler: "handelPanelChange",
    },
  },
  mounted() {
    // range: the right panel shows the month after the left panel
    if (this.isRange && this.index === 1) {
      const LEFT = this.getSibling();
      if (LEFT) {
        this.updateNow(new Date(LEFT.calendarYear, LEFT.calendarMonth + 1));
      }
    }
  },
  beforeUnmount() {
    this.destroyListenerForPressTabButton();
    this.destroyListenerForPressEscapeButton();
  },
  methods: {
    handelPanelChange(panel) {
      if (panel === "YEAR") {
        this.firstYear = Math.floor(this.calendarYear / 10) * 10;
      } else if (panel === "TIME") {
        this.$nextTick().then(() => {
          const list = this.$el.querySelectorAll(".a_datepicker__panel_time .a_datepicker__time_list");
          for (let i = 0, len = list.length; i < len; i++) {
            const el = list[i];
            scrollIntoView(el, el.querySelector(".actived"));
          }
        });
      }
    },

    init(val) {
      if (val) {
        const type = this.type;
        if (type === "month") {
          this.showPanelMonth();
        } else if (type === "year") {
          this.showPanelYear();
        } else if (type === "time") {
          this.showPanelTime();
        } else {
          this.showPanelDate();
        }
        this.setListenerForPressEscapeButton();
      } else {
        this.showPanelNone();
        this.updateNow(this.value);
        this.destroyListenerForPressEscapeButton();
      }
      this.emitEventBusDestroyAllListenerForPressButtonsForPanels();
    },

    updateNow(value) {
      this.now = this.getNow(value);
    },

    syncRangeSibling() {
      if (!this.isRange) {
        return;
      }
      const SIBLING = this.getSibling();
      if (!SIBLING) {
        return;
      }
      const SIBLING_NOW = new Date(this.calendarYear, this.calendarMonth + (this.index === 0 ? 1 : -1)).getTime();
      if (SIBLING.now !== SIBLING_NOW) {
        SIBLING.updateNow(SIBLING_NOW);
      }
    },

    getCriticalTime(value) {
      if (!value) {
        return null;
      }
      const date = new Date(value);
      if (this.type === "year") {
        return new Date(date.getFullYear(), 0).getTime();
      } else if (this.type === "month") {
        return new Date(date.getFullYear(), date.getMonth()).getTime();
      } else if (this.type === "date") {
        return date.setHours(0, 0, 0, 0);
      }
      return date.getTime();
    },

    inBefore(time, startAt) {
      if (startAt === undefined) {
        startAt = this.startAt;
      }

      return (
        (this.minDateTime && time < this.minDateTime) ||
        (startAt && time < this.getCriticalTime(startAt))
      );
    },

    inAfter(time, endAt) {
      if (endAt === undefined) {
        endAt = this.endAt;
      }

      return (
        (this.maxDateTime && time > this.maxDateTime) ||
        (endAt && time > this.getCriticalTime(endAt))
      );
    },

    inDisabledDays(time) {
      if (Array.isArray(this.disabledDays)) {
        return this.disabledDays.some(v => this.getCriticalTime(v) === time);
      }
      if (typeof this.disabledDays === "function") {
        return this.disabledDays(new Date(time));
      }
      return false;
    },

    isDisabledYear(year) {
      const time = new Date(year, 0).getTime();
      const maxTime = new Date(year + 1, 0).getTime() - 1;
      return (
        this.inBefore(maxTime) ||
        this.inAfter(time) ||
        (this.type === "year" && this.inDisabledDays(time))
      );
    },

    isDisabledMonth(month) {
      const time = new Date(this.calendarYear, month).getTime();
      const maxTime = new Date(this.calendarYear, month + 1).getTime() - 1;
      return (
        this.inBefore(maxTime) ||
        this.inAfter(time) ||
        (this.type === "month" && this.inDisabledDays(time))
      );
    },

    isDisabledDate(date) {
      const time = new Date(date).getTime();
      const maxTime = new Date(date).setHours(23, 59, 59, 999);
      return (
        this.inBefore(maxTime) ||
        this.inAfter(time) ||
        this.inDisabledDays(time)
      );
    },

    isDisabledTime(date, startAt, endAt) {
      const time = new Date(date).getTime();
      return (
        this.inBefore(time, startAt) ||
        this.inAfter(time, endAt) ||
        this.inDisabledDays(time)
      );
    },

    selectDate(date) {
      if (this.type === "datetime") {
        let time = new Date(date);
        if (isDateObject(this.value)) {
          time.setHours(
            this.value.getHours(),
            this.value.getMinutes(),
            this.value.getSeconds(),
          );
        }
        time = this.normalizeTimeByPrecision(time);
        if (this.isDisabledTime(time)) {
          time.setHours(0, 0, 0, 0);
          if (this.notBefore &&
            time.getTime() < new Date(this.notBefore).getTime()) {
            time = new Date(this.notBefore);
          }
          if (this.startAt &&
            time.getTime() < new Date(this.startAt).getTime()) {
            time = new Date(this.startAt);
          }
        }
        this.selectTime(time, false, true);
        this.showPanelTime();
        return;
      }
      this.$emit("selectDate", date);
    },

    normalizeTimeByPrecision(time) {
      const TIME_LOCAL = new Date(time);

      if (this.timePrecisionLocal === "hour") {
        TIME_LOCAL.setMinutes(0, 0, 0);
      } else if (this.timePrecisionLocal === "minute") {
        TIME_LOCAL.setSeconds(0, 0);
      }

      return TIME_LOCAL;
    },

    selectYear({ year, isButtonClick }) {
      this.changeCalendarYear(year);
      if (this.type.toLowerCase() === "year") {
        return this.selectDate(new Date(this.now));
      }
      this.showPanelMonth();
      if (isButtonClick) {
        this.setFocusToActivePanel();
      }
    },

    selectMonth({ month, isButtonClick }) {
      this.changeCalendarMonth(month);
      if (this.type.toLowerCase() === "month") {
        return this.selectDate(new Date(this.now));
      }
      this.showPanelDate();
      if (isButtonClick) {
        this.setFocusToActivePanel();
      }
    },

    // isDateClick: the time comes from a click on a day (type datetime)
    selectTime(time, statusClose = false, isDateClick = false) {
      this.$emit("selectTime", time, statusClose, isDateClick);
    },

    changeCalendarYear(year) {
      this.updateNow(new Date(year, this.calendarMonth));
    },

    changeCalendarMonth(month) {
      this.updateNow(new Date(this.calendarYear, month));
    },

    getSibling() {
      const PANELS = [
        this.$parent.$refs.calendarPanelRef,
      ];
      if (this.$parent.$refs.calendarPanel2Ref) {
        PANELS.push(this.$parent.$refs.calendarPanel2Ref);
      }
      const calendars = PANELS.filter(
        v => v.$options.name === this.$options.name,
      );
      const index = calendars.indexOf(this);
      /* eslint-disable-next-line no-bitwise */
      return calendars[index ^ 1];
    },

    handleIconMonth(flag) {
      const month = this.calendarMonth;
      this.changeCalendarMonth(month + flag);
      this.$parent.$emit("changeCalendarMonth", {
        month,
        flag,
        vm: this,
        sibling: this.getSibling(),
      });
    },

    handleIconYear(flag) {
      if (this.panel === "YEAR") {
        this.changePanelYears(flag);
      } else {
        const year = this.calendarYear;
        this.changeCalendarYear(year + flag);
        this.$parent.$emit("changeCalendarYear", {
          year,
          flag,
          vm: this,
          sibling: this.getSibling(),
        });
      }
    },

    handleBtnYear($event) {
      $event.stopPropagation();
      this.showPanelYear();
      if (this.isWorkWithKeyboard) {
        this.setFocusToActivePanel();
      }
    },

    handleBtnMonth($event) {
      $event.stopPropagation();
      this.showPanelMonth();
      if (this.isWorkWithKeyboard) {
        this.setFocusToActivePanel();
      }
    },

    handleTimeHeader($event) {
      $event.stopPropagation();
      if (this.type === "time") {
        return;
      }
      this.showPanelDate();
      if (this.isWorkWithKeyboard) {
        this.setFocusToActivePanel();
      }
    },

    changePanelYears(flag) {
      this.firstYear = this.firstYear + flag * 10;
    },

    showPanelNone() {
      this.panel = "NONE";
      this.isFocusPanelChild = false;
      this.destroyListenerForPressTabButton();
      this.emitEventBusDestroyAllListenerForPressButtonsForPanels();
      this.setWorkWithoutKeyboard();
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
      this.setWorkWithKeyboard();
      this.setFocusToActivePanel();
      this.setListenerForPressTabButton();
    },

    setFocusToActivePanel() {
      this.isFocusPanelChild = true;
      this.setFocusToActiveElementInChild();
    },

    removeFocusFromActivePanel() {
      if (this.isFocusPanelChild) {
        this.isFocusPanelChild = false;
        this.emitEventBusDestroyAllListenerForPressButtonsForPanels();
      }
    },

    setFocusToActiveElementInChild() {
      if (this.panel === "DATE") {
        this.$refs?.panelDate?.setFocusToActiveDay();
      } else if (this.panel === "TIME") {
        this.$refs?.panelTime?.setFocusToActiveTime();
      } else if (this.panel === "YEAR") {
        this.$refs?.panelYear?.setFocusToActiveYear();
      } else if (this.panel === "MONTH") {
        this.$refs?.panelMonth?.setFocusToActiveMonth();
      }
    },

    setListenerForPressTabButton() {
      document.addEventListener("keydown", this.pressTabButton);
    },

    destroyListenerForPressTabButton() {
      document.removeEventListener("keydown", this.pressTabButton);
    },

    pressTabButton($event) {
      const KEY_CODE = $event.keyCode;
      if (KEY_CODE === AKeysCode.tab) {
        this.trapFocus($event);
        this.stopCurrentEvent($event);
      }
    },

    trapFocus(EVENT) {
      const FOCUSABLE_ELEMENTS = this.$el.querySelectorAll(".a_datepicker__calendar__tab");
      if (FOCUSABLE_ELEMENTS.length <= 1) {
        return;
      }
      let isFocused = false;
      let isFocusedPanel = false;
      forEach(FOCUSABLE_ELEMENTS, (element, elementIndex) => {
        if (document.activeElement === element) {
          if (EVENT.shiftKey) {
            if (elementIndex === 0) {
              FOCUSABLE_ELEMENTS[FOCUSABLE_ELEMENTS.length - 1].focus();
              isFocusedPanel = true;
            } else {
              FOCUSABLE_ELEMENTS[elementIndex - 1].focus();
            }
          } else {
            if (elementIndex === FOCUSABLE_ELEMENTS.length - 1) {
              FOCUSABLE_ELEMENTS[0].focus();
            } else {
              FOCUSABLE_ELEMENTS[elementIndex + 1].focus();
            }
            if (elementIndex === FOCUSABLE_ELEMENTS.length - 2) {
              isFocusedPanel = true;
            }
          }
          isFocused = true;
          return false;
        }
      });
      if (!isFocused) {
        if (EVENT.shiftKey) {
          FOCUSABLE_ELEMENTS[FOCUSABLE_ELEMENTS.length - 2].focus();
        } else {
          FOCUSABLE_ELEMENTS[0].focus();
        }
      }
      if (isFocusedPanel) {
        this.setFocusToActivePanel();
      } else {
        this.removeFocusFromActivePanel();
      }
    },

    setWorkWithKeyboard() {
      this.isWorkWithKeyboard = true;
    },

    setWorkWithoutKeyboard() {
      this.isWorkWithKeyboard = false;
    },

    setListenerForPressEscapeButton() {
      document.addEventListener("keydown", this.pressEscapeButton);
    },

    destroyListenerForPressEscapeButton() {
      document.removeEventListener("keydown", this.pressEscapeButton);
    },

    pressEscapeButton($event) {
      const KEY_CODE = $event.keyCode;
      if (KEY_CODE === AKeysCode.escape) {
        this.$emit("closePopup", true);
      }
    },
  },
  render() {
    return h("div", {
      class: ["a_datepicker__calendar", `a_datepicker__calendar_${ this.panel.toLowerCase() }`],
      role: "region",
      "aria-labelledby": this.idForHeaderParent,
      onClick: $event => $event.stopPropagation(),
    }, [
      h("div", {
        id: this.idForHeaderParent,
        class: "a_sr_only",
      }, [
        h("div", {
          id: this.idForHeader,
          "aria-live": "polite",
        }, [
          this.panel === "DATE" && h("span", null, this.months[this.calendarMonth]),
          (this.panel === "DATE" || this.panel === "MONTH") && h("span", null, this.calendarYear),
          this.panel === "YEAR" && h("span", null, this.yearHeader),
          this.panel === "TIME" && h("span", null, this.timeHeader),
        ]),
        h("div", null, this.suffixForHeader),
      ]),
      h("div", {
        class: "a_datepicker__calendar__header",
      }, [
        h("div", null, [
          this.isButtonPrevYearVisible && h("button", {
            class: "a_datepicker__icon_last_year a_datepicker__calendar__tab",
            type: "button",
            "aria-label": this.ariaLabelForButtonLastYear,
            innerHTML: "&laquo;",
            onClick: $event => {
              $event.stopPropagation();
              this.handleIconYear(-1);
            },
          }),
          this.isButtonPrevMonthVisible && h("button", {
            class: "a_datepicker__icon_last_month a_datepicker__calendar__tab",
            type: "button",
            "aria-label": this.ariaLabelForButtonLastMonth,
            innerHTML: "&lsaquo;",
            onClick: $event => {
              $event.stopPropagation();
              this.handleIconMonth(-1);
            },
          }),
        ]),
        h("div", null, [
          this.panel === "DATE" && h("button", {
            class: "a_datepicker__current_month a_datepicker__calendar__tab",
            type: "button",
            "aria-label": this.ariaLabelForButtonCurrentMonth,
            onClick: this.handleBtnMonth,
          }, this.months[this.calendarMonth]),
          (this.panel === "DATE" || this.panel === "MONTH") && h("button", {
            class: "a_datepicker__current_year a_datepicker__calendar__tab",
            type: "button",
            "aria-label": this.ariaLabelForButtonCurrentYear,
            onClick: this.handleBtnYear,
          }, this.calendarYear),
          this.panel === "YEAR" && h("span", {
            class: "a_datepicker__current_year",
          }, this.yearHeader),
          this.panel === "TIME" && h("span", null, [
            this.type === "time" ?
              h("span", {
                class: "a_datepicker__time_header",
              }, this.timeHeader) :
              h("button", {
                class: "a_datepicker__time_header a_datepicker__calendar__tab",
                type: "button",
                "aria-label": this.ariaLabelForButtonToDays,
                onClick: this.handleTimeHeader,
              }, this.timeHeader),
          ]),
        ]),
        h("div", null, [
          this.isButtonNextMonthVisible && h("button", {
            class: "a_datepicker__icon_next_month a_datepicker__calendar__tab",
            type: "button",
            "aria-label": this.ariaLabelForButtonNextMonth,
            innerHTML: "&rsaquo;",
            onClick: $event => {
              $event.stopPropagation();
              this.handleIconMonth(1);
            },
          }),
          this.isButtonNextYearVisible && h("button", {
            class: "a_datepicker__icon_next_year a_datepicker__calendar__tab",
            type: "button",
            "aria-label": this.ariaLabelForButtonNextYear,
            innerHTML: "&raquo;",
            onClick: $event => {
              $event.stopPropagation();
              this.handleIconYear(1);
            },
          }),
        ]),
      ]),
      h("div", {
        class: "a_datepicker__calendar__content",
      }, [
        h(APanelDate, {
          ref: "panelDate",
          id: this.id,
          calendarMonth: this.calendarMonth,
          calendarYear: this.calendarYear,
          class: {
            a_datepicker__panel_focus: this.isFocusPanelChild,
            a_datepicker__calendar__tab: this.panel === "DATE",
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
          style: this.panel !== "DATE" ? "display: none;" : "",
          tabindex: 0,
          value: this.value,
          onSelect: this.selectDate,
          onHandleIconMonth: this.handleIconMonth,
          onHoverDate: time => this.$emit("hoverDate", time),
        }),
        h(APanelYear, {
          ref: "panelYear",
          id: this.id,
          style: this.panel !== "YEAR" ? "display: none;" : "",
          class: {
            a_datepicker__panel_focus: this.isFocusPanelChild,
            a_datepicker__calendar__tab: this.panel === "YEAR",
          },
          value: this.value,
          disabledYear: this.isDisabledYear,
          firstYear: this.firstYear,
          onSelect: this.selectYear,
          onHandleIconYear: this.handleIconYear,
        }),
        h(APanelMonth, {
          ref: "panelMonth",
          id: this.id,
          style: this.panel !== "MONTH" ? "display: none;" : "",
          class: {
            a_datepicker__panel_focus: this.isFocusPanelChild,
            a_datepicker__calendar__tab: this.panel === "MONTH",
          },
          value: this.value,
          disabledMonth: this.isDisabledMonth,
          calendarYear: this.calendarYear,
          currentLanguage: this.currentLanguage,
          onSelect: this.selectMonth,
          onHandleIconYear: this.handleIconYear,
        }),
        h(APanelTime, {
          ref: "panelTime",
          id: this.id,
          style: this.panel !== "TIME" ? "display: none;" : "",
          class: {
            a_datepicker__panel_focus: this.isFocusPanelChild,
            a_datepicker__calendar__tab: this.panel === "TIME",
          },
          minuteStep: this.minuteStep,
          timePrecision: this.timePrecision,
          value: this.value,
          disabledTime: this.isDisabledTime,
          timeType: this.timeType,
          currentLanguage: this.currentLanguage,
          onSelect: this.selectTime,
        }),
      ]),
    ]);
  },
};
