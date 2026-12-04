export default function EventsAPI() {
  const dataEvents = [
    {
      name: "click",
      description: "_A_SCROLL_MENU_EVENTS_CLICK_DESCRIPTION_",
      type: "Function",
    },
    {
      name: "itemsChange",
      description: "_A_SCROLL_MENU_EVENTS_ITEMS_CHANGE_DESCRIPTION_",
      type: "Function",
    },
    {
      name: "update:modelValue",
      description: "_A_SCROLL_MENU_EVENTS_UPDATE_MODEL_VALUE_DESCRIPTION_",
      type: "Function",
    },
  ];

  return {
    dataEvents,
  };
}
