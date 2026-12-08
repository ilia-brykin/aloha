import {
  computed,
  nextTick,
  ref,
  toRef,
} from "vue";

import {
  formatDate as formatDateByTokens,
  parseDateByFormat,
} from "../../../utils/utilsDate";
import {
  formatDate,
  isDateObject,
  isPlainObject,
  isValidDate,
  isValidRangeDate,
  parseDate,
} from "../utils";


export default function EventsAPI(props, { emit }, {
  calendarPanelRef = ref(undefined),
  changeModel = () => {},
  closePopover = () => {},
  formatLocal = computed(() => ""),
  formatSaveLocal = computed(() => ""),
  initCalendar = () => {},
  setCloseFocus = () => {},
}) {
  const range = toRef(props, "range");
  const rangeSeparator = toRef(props, "rangeSeparator");
  const confirm = toRef(props, "confirm");
  const disabled = toRef(props, "disabled");
  const modelValue = toRef(props, "modelValue");
  const editable = toRef(props, "editable");
  const maxDate = toRef(props, "maxDate");
  const minDate = toRef(props, "minDate");
  const type = toRef(props, "type");

  const locale = toRef(props, "locale");

  const currentValue = ref(null);
  const userInput = ref(null);

  const initCurrentValue = () => {
    currentValue.value = range.value ? [null, null] : null;
  };

  const isValidValueText = value => {
    return !!parseDate(value, formatLocal.value, formatSaveLocal.value, locale.value);
  };

  const valueToText = value => {
    try {
      const DATE = parseDateByFormat(value, formatSaveLocal.value, { locale: locale.value });
      return DATE ? formatDateByTokens(DATE, formatLocal.value, { locale: locale.value }) : "";
    } catch(e) {
      return "";
    }
  };

  const isValidModelValue = value => {
    try {
      return !!parseDateByFormat(value, formatSaveLocal.value);
    } catch(e) {
      return false;
    }
  };

  const isValidRangeModelValue = value => {
    return Array.isArray(value) &&
      value.length === 2 &&
      isValidModelValue(value[0]) &&
      isValidModelValue(value[1]);
  };

  const stringify = date => {
    return (isPlainObject(formatLocal.value) && typeof formatLocal.value.stringify === "function")
      ? formatLocal.value.stringify(date)
      : formatDate(date, formatLocal.value, locale.value);
  };

  const text = computed(() => {
    if (userInput.value !== null) {
      return userInput.value;
    }

    if (!range.value) {
      if (isValidValueText(modelValue.value)) {
        return valueToText(modelValue.value);
      }
      return "";
    }

    if (isValidRangeModelValue(modelValue.value)) {
      return `${ valueToText(modelValue.value[0]) } ${ rangeSeparator.value } ${ valueToText(modelValue.value[1]) }`;
    }
    return "";
  });

  const isDatesEqual = (a, b) => {
    return isDateObject(a) && isDateObject(b) && a.getTime() === b.getTime();
  };

  const isRangeEqual = (a, b) => {
    return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((item, index) => isDatesEqual(item, b[index]));
  };

  const emitDate = eventName => {
    // an incomplete range (only the start or only the end) is empty
    const value = range.value ?
      (isValidRangeDate(currentValue.value) ? currentValue.value.map(date => formatDate(date, formatSaveLocal.value)) : []) :
      formatDate(currentValue.value, formatSaveLocal.value);
    changeModel({
      model: value,
    });
    emit(eventName, value);
  };

  const updateDate = (confirmLocal = false) => {
    if ((confirm.value && !confirmLocal) || disabled.value) {
      return false;
    }
    const equal = range.value ? isRangeEqual(modelValue.value, currentValue.value) : isDatesEqual(modelValue.value, currentValue.value);
    if (equal) {
      return false;
    }
    emitDate("change");
    return true;
  };

  const clearDate = $event => {
    if ($event) {
      $event.stopPropagation();
    }
    const date = range.value ? [null, null] : null;
    currentValue.value = date;
    updateDate(true);
    emit("clear");
  };

  const selectDate = date => {
    currentValue.value = date;
    updateDate() && closePopover();
    setCloseFocus();
  };

  const selectTime = (time, close) => {
    currentValue.value = time;
    updateDate() && close && closePopover();
    if (close) {
      setCloseFocus();
    }
  };

  // range: 0 - the next time changes the start, 1 - the end
  const rangeTarget = ref(0);

  const getDay = date => new Date(date).setHours(0, 0, 0, 0);

  // range: the day under the mouse (time of the day) for the preview of the range
  const rangeHover = ref(undefined);

  // range: the first click is one end, the second click the other one (also before the first: backwards)
  const selectRangeDate = date => {
    const [START, END] = currentValue.value || [];
    const IS_END = !!START && !END;
    const IS_BACKWARDS = IS_END && getDay(date) < getDay(START);
    rangeTarget.value = IS_END && !IS_BACKWARDS ? 1 : 0;
    rangeHover.value = undefined;
    if (!IS_END) {
      currentValue.value = [date, null];
    } else {
      currentValue.value = IS_BACKWARDS ? [date, START] : [START, date];
    }
    if (IS_END && updateDate() && type.value !== "datetime") {
      closePopover();
      setCloseFocus();
    }
  };

  // range with time: a click on a day (isDateClick) is selectRangeDate, the time panel changes the start or the end
  const selectRangeTime = (time, close, isDateClick) => {
    if (isDateClick) {
      selectRangeDate(time);
      return;
    }
    const VALUE = [...(currentValue.value || [null, null])];
    VALUE[rangeTarget.value] = time;
    currentValue.value = VALUE;
    if (isValidRangeDate(VALUE)) {
      updateDate() && close && closePopover();
    }
    if (close) {
      setCloseFocus();
    }
  };

  const parse = value => {
    return (isPlainObject(formatLocal.value) && typeof formatLocal.value.parse === "function")
      ? formatLocal.value.parse(value)
      : parseDate(value, formatLocal.value, formatSaveLocal.value, locale.value);
  };

  const fromValueToDate = value => {
    try {
      const DATE = parseDateByFormat(value, formatLocal.value, { locale: locale.value });
      return DATE ? formatDateByTokens(DATE) : null;
    } catch(e) {
      return null;
    }
  };

  const fromModalValueToDate = value => {
    try {
      const DATE = parseDateByFormat(value, formatSaveLocal.value);
      return DATE ? formatDateByTokens(DATE) : null;
    } catch(e) {
      return null;
    }
  };

  // like getCriticalTime of the panel: year and month compare the start of the period
  const getCriticalTime = value => {
    if (!value) {
      return null;
    }
    const DATE = new Date(value);
    if (type.value === "year") {
      return new Date(DATE.getFullYear(), 0).getTime();
    }
    if (type.value === "month") {
      return new Date(DATE.getFullYear(), DATE.getMonth()).getTime();
    }
    return DATE.getTime();
  };

  // min-date / max-date without the panel (it exists only while the calendar is open, e.g. not after Enter)
  const isOutOfRange = date => {
    const TIME = new Date(date).getTime();
    const MIN = getCriticalTime(minDate.value);
    const MAX = getCriticalTime(maxDate.value);
    return !!((MIN && TIME < MIN) || (MAX && TIME > MAX));
  };

  const handleChange = () => {
    if (editable.value && userInput.value !== null) {
      let value = text.value;
      const checkDate = calendarPanelRef.value?.isDisabledTime || isOutOfRange;
      if (!value) {
        clearDate();
        return;
      }
      if (range.value) {
        const VALUES = value.split(rangeSeparator.value).map(item => item.trim());
        if (VALUES.length === 2) {
          const START = fromValueToDate(VALUES[0]);
          const END = fromValueToDate(VALUES[1]);
          if (isValidRangeDate([START, END]) && !checkDate(START, null, END) && !checkDate(END, START, null)) {
            currentValue.value = [START, END];
            updateDate(true);
            closePopover();
            return;
          }
        }
        emit("inputError", value);
        return;
      }
      if (type.value === "time") {
        value = `${ formatDateByTokens(new Date(), "DD.MM.YYYY") } ${ value }`;
      }
      const date = fromValueToDate(value);
      if (date && !checkDate(date, null, null)) {
        currentValue.value = date;
        updateDate(true);
        closePopover();
        return;
      }

      emit("inputError", value);
    }
  };

  // the calendar is closed (e.g. after Enter): open it first, then the focus goes into it
  const setFocusToPanel = () => {
    if (calendarPanelRef.value) {
      calendarPanelRef.value.setFocusToActivePanelFromParent();
      return;
    }
    initCalendar();
    nextTick().then(() => {
      calendarPanelRef.value?.setFocusToActivePanelFromParent();
    });
  };

  const handleKeydown = $event => {
    if ($event.key === "Tab" || $event.key === "Enter") {
      // ie emit the watch before the change event
      handleChange();
      userInput.value = null;
      closePopover();
    } else if ($event.key === "ArrowUp" || $event.key === "ArrowDown") {
      setFocusToPanel();
      $event.stopPropagation();
      $event.preventDefault();
    }
  };

  const confirmDate = () => {
    const valid = range.value ? isValidRangeDate(currentValue.value) : isValidDate(currentValue.value);
    if (valid) {
      updateDate(true);
    }
    emitDate("confirm");
    closePopover();
  };

  const handleInput = event => {
    userInput.value = event.target.value;
  };

  const onModelValueChange = value => {
    if (range.value) {
      currentValue.value = isValidRangeModelValue(value) ? value.map(fromModalValueToDate) : [null, null];
    } else {
      currentValue.value = isValidModelValue(value) ? fromModalValueToDate(value) : null;
    }
  };

  return {
    clearDate,
    confirmDate,
    currentValue,
    emitDate,
    handleChange,
    handleInput,
    handleKeydown,
    initCurrentValue,
    onModelValueChange,
    parse,
    selectDate,
    rangeHover,
    rangeTarget,
    selectRangeDate,
    selectRangeTime,
    selectTime,
    stringify,
    text,
    updateDate,
    userInput,
  };
}
