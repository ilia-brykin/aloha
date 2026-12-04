export default function ExposesAPI() {
  const dataExposes = [
    {
      name: "activeId",
      description: "_A_SCROLL_MENU_EXPOSES_ACTIVE_ID_DESCRIPTION_",
      type: "Object",
    },
    {
      name: "refresh",
      description: "_A_SCROLL_MENU_EXPOSES_REFRESH_DESCRIPTION_",
      type: "Function",
    },
    {
      name: "scrollTo",
      description: "_A_SCROLL_MENU_EXPOSES_SCROLL_TO_DESCRIPTION_",
      type: "Function",
    },
  ];

  return {
    dataExposes,
  };
}
