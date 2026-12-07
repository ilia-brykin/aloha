export default function EventsAPI() {
  const dataEvents = [
    {
      name: "update:applied-model",
      description: "_A_FILTERS_RIGHT_EVENTS_UPDATE_APPLIED_MODEL_DESCRIPTION_",
      type: "Function",
    },
    {
      name: "update:unapplied-model",
      description: "_A_FILTERS_RIGHT_EVENTS_UPDATE_UNAPPLIED_MODEL_DESCRIPTION_",
      type: "Function",
    },
  ];

  return {
    dataEvents,
  };
}
