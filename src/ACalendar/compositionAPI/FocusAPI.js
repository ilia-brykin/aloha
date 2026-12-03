import {
  computed,
  nextTick,
  ref,
  toRef,
} from "vue";

import {
  CALENDAR_DAY_FORMAT,
} from "../const";
import {
  addToDate,
  formatDate,
} from "../../utils/utilsDate";

export default function FocusAPI(props, {
  goToDate = () => {},
  focusableDayKeys = computed(() => []),
  isDayVisible = () => true,
  isTimeGridView = computed(() => false),
  modelValueKey = computed(() => undefined),
}) {
  const firstDayOfWeek = toRef(props, "firstDayOfWeek");

  const focusedKey = ref(undefined);
  const elements = {};

  const setDayElement = (key, element) => {
    if (element) {
      elements[key] = element;
    } else {
      delete elements[key];
    }
  };

  // Only one day is in the tab order (roving tabindex), the arrow keys move between the days
  const tabbableKey = computed(() => {
    const CANDIDATES = [focusedKey.value, modelValueKey.value, formatDate(new Date(), CALENDAR_DAY_FORMAT)];
    return CANDIDATES.find(key => focusableDayKeys.value.indexOf(key) !== -1) || focusableDayKeys.value[0];
  });

  const focusDay = async key => {
    focusedKey.value = key;
    if (focusableDayKeys.value.indexOf(key) === -1) {
      goToDate(key);
    }
    await nextTick();
    elements[key]?.focus();
  };

  const onFocusDay = ({ day }) => {
    focusedKey.value = day.key;
  };

  const getKeyForKeydown = ({ key, date }) => {
    const WEEKDAY_INDEX = (date.getDay() - firstDayOfWeek.value + 7) % 7;
    switch (key) {
      case "ArrowLeft":
        return addToDate(date, -1, "day");
      case "ArrowRight":
        return addToDate(date, 1, "day");
      case "ArrowUp":
        return addToDate(date, -1, "week");
      case "ArrowDown":
        return addToDate(date, 1, "week");
      case "Home":
        return addToDate(date, -WEEKDAY_INDEX, "days");
      case "End":
        return addToDate(date, 6 - WEEKDAY_INDEX, "days");
      // A month in the month view, a week in the week and the day view
      case "PageUp":
        return addToDate(date, -1, isTimeGridView.value ? "week" : "month");
      case "PageDown":
        return addToDate(date, 1, isTimeGridView.value ? "week" : "month");
      default:
        return undefined;
    }
  };

  // The work week hides days: the focus jumps over them in the direction of the key
  const SKIP_DIRECTIONS = {
    ArrowLeft: -1,
    ArrowRight: 1,
    Home: 1,
    End: -1,
  };

  const onKeydownDay = ({ day, $event }) => {
    let date = getKeyForKeydown({ key: $event.key, date: day.date });
    if (!date) {
      return;
    }
    $event.preventDefault();
    for (let step = 0; step < 7 && !isDayVisible(formatDate(date, CALENDAR_DAY_FORMAT)); step++) {
      date = addToDate(date, SKIP_DIRECTIONS[$event.key] || 1, "day");
    }
    focusDay(formatDate(date, CALENDAR_DAY_FORMAT));
  };

  return {
    focusDay,
    onFocusDay,
    onKeydownDay,
    setDayElement,
    tabbableKey,
  };
}
