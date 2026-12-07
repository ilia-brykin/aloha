export default function EventsAPI() {
  const dataEvents = [
    {
      name: "update:model-value",
      description: "_A_UI_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_",
      type: "Function",
    },
    {
      name: "focus",
      description: "_A_UI_EVENTS_FOCUS_DESCRIPTION_",
      type: "Function",
    },
    {
      name: "blur",
      description: "_A_UI_EVENTS_BLUR_DESCRIPTION_",
      type: "Function",
    },
    {
      name: "open",
      description: "_A_SELECT_EVENTS_OPEN_DESCRIPTION_",
      type: "Function",
    },
    {
      name: "on-search-outside",
      description: "_A_UI_EVENTS_ON_SEARCH_OUTSIDE_DESCRIPTION_",
      type: "Function",
    },
    {
      name: "update-data",
      description: "_A_UI_EVENTS_UPDATE_DATA_DESCRIPTION_",
      type: "Function",
    },
  ];

  return {
    dataEvents,
  };
}
