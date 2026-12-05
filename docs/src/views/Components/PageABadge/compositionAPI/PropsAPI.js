export default function PropsAPI() {
  const dataProps = [
    {
      name: "always-translate",
      description: "_A_BADGE_PROPS_ALWAYS_TRANSLATE_DESCRIPTION_",
      type: "Boolean",
      default: undefined,
      required: false,
    },
    {
      name: "color",
      description: "_A_BADGE_PROPS_COLOR_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
    },
    {
      name: "count",
      description: "_A_BADGE_PROPS_COUNT_DESCRIPTION_",
      type: "Number / String",
      default: undefined,
      required: false,
    },
    {
      name: "extra",
      description: "_A_BADGE_PROPS_EXTRA_DESCRIPTION_",
      type: "Object",
      default: undefined,
      required: false,
    },
    {
      name: "is-dot",
      description: "_A_BADGE_PROPS_IS_DOT_DESCRIPTION_",
      type: "Boolean",
      default: "false",
      required: false,
    },
    {
      name: "is-pill",
      description: "_A_BADGE_PROPS_IS_PILL_DESCRIPTION_",
      type: "Boolean",
      default: "false",
      required: false,
    },
    {
      name: "max",
      description: "_A_BADGE_PROPS_MAX_DESCRIPTION_",
      type: "Number",
      default: "99",
      required: false,
    },
    {
      name: "placement",
      description: "_A_BADGE_PROPS_PLACEMENT_DESCRIPTION_",
      type: "String",
      default: "top-end",
      required: false,
    },
    {
      name: "show-zero",
      description: "_A_BADGE_PROPS_SHOW_ZERO_DESCRIPTION_",
      type: "Boolean",
      default: "false",
      required: false,
    },
    {
      name: "tag",
      description: "_A_BADGE_PROPS_TAG_DESCRIPTION_",
      type: "String",
      default: "span",
      required: false,
    },
    {
      name: "text",
      description: "_A_BADGE_PROPS_TEXT_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
    },
    {
      name: "text-screen-reader",
      description: "_A_BADGE_PROPS_TEXT_SCREEN_READER_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
    },
  ];

  return {
    dataProps,
  };
}
