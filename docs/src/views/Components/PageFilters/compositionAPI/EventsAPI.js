export default function EventsAPI() {
  const dataEvents = [
    {
      name: "update:applied-model",
      description: "_A_FILTERS_EVENTS_UPDATE_APPLIED_MODEL_DESCRIPTION_",
      type: "Function",
    },
    {
      name: "update:unapplied-model",
      description: "_A_FILTERS_EVENTS_UPDATE_UNAPPLIED_MODEL_DESCRIPTION_",
      type: "Function",
    },
    {
      name: "start-search",
      description: "_A_FILTERS_EVENTS_START_SEARCH_DESCRIPTION_",
      type: "Function",
    },
    {
      name: "update:main-model",
      description: "_A_FILTERS_EVENTS_UPDATE_MAIN_MODEL_DESCRIPTION_",
      type: "Function",
    },
  ];

  return {
    dataEvents,
  };
}
