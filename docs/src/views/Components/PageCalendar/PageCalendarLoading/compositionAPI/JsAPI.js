export default function JsAPI() {
  const codeJs = `// PageCalendarLoading.js
import {
  ACalendar,
} from "aloha-vue";

import LoadingAPI from "./compositionAPI/LoadingAPI";

export default {
  components: {
    ACalendar,
  },
  setup() {
    const {
      events,
      isLoading,
      loadEvents,
    } = LoadingAPI();

    return {
      events,
      isLoading,
      loadEvents,
    };
  },
};

// compositionAPI/LoadingAPI.js
import {
  ref,
} from "vue";

import {
  filterDate,
} from "aloha-vue";

export default function LoadingAPI() {
  const events = ref([]);
  const isLoading = ref(false);

  // A server would return the events of the shown days: here every day gets an event after a short time
  const loadEvents = ({ start, end }) => {
    isLoading.value = true;
    setTimeout(() => {
      const EVENTS = [];
      for (const DAY = new Date(\`\${ start }T00:00\`); filterDate(DAY, { format: "YYYY-MM-DD" }) <= end; DAY.setDate(DAY.getDate() + 3)) {
        const KEY = filterDate(DAY, { format: "YYYY-MM-DD" });
        EVENTS.push({ id: KEY, label: \`Loaded \${ filterDate(DAY, { format: "DD.MM." }) }\`, start: \`\${ KEY }T10:00:00\` });
      }
      events.value = EVENTS;
      isLoading.value = false;
    }, 800);
  };

  return {
    events,
    isLoading,
    loadEvents,
  };
}`;

  return {
    codeJs,
  };
}
