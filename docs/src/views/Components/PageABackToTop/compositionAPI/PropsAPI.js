export default function PropsAPI() {
  const dataProps = [
    {
      name: "behavior",
      description: "_A_BACK_TO_TOP_PROPS_BEHAVIOR_DESCRIPTION_",
      type: "String",
      default: "smooth",
      required: false,
    },
    {
      name: "button-class",
      description: "_A_BACK_TO_TOP_PROPS_BUTTON_CLASS_DESCRIPTION_",
      type: "String / Object / Array",
      default: "a_btn a_btn_secondary",
      required: false,
    },
    {
      name: "offset",
      description: "_A_BACK_TO_TOP_PROPS_OFFSET_DESCRIPTION_",
      type: "Number",
      default: "300",
      required: false,
    },
    {
      name: "placement",
      description: "_A_BACK_TO_TOP_PROPS_PLACEMENT_DESCRIPTION_",
      type: "String",
      default: "bottom-end",
      required: false,
    },
    {
      name: "scroll-container",
      description: "_A_BACK_TO_TOP_PROPS_SCROLL_CONTAINER_DESCRIPTION_",
      type: "String / Object",
      default: undefined,
      required: false,
    },
    {
      name: "title",
      description: "_A_BACK_TO_TOP_PROPS_TITLE_DESCRIPTION_",
      type: "String",
      default: "_A_BACK_TO_TOP_TITLE_",
      required: false,
    },
  ];

  return {
    dataProps,
  };
}
