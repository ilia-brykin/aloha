export default function PropsAPI() {
  const dataProps = [
    {
      name: "data",
      description: "_A_GET_PROPS_DATA_DESCRIPTION_",
      type: "String / Number / Boolean / Array / Object / Date / Function / Symbol",
      default: undefined,
      required: false,
    },
    {
      name: "default-value",
      description: "_A_GET_PROPS_DEFAULT_VALUE_DESCRIPTION_",
      type: "String / Number / Boolean / Array / Object / Date / Function / Symbol",
      default: undefined,
      required: false,
    },
    {
      name: "filter",
      description: "_A_GET_PROPS_FILTER_DESCRIPTION_",
      type: "String / Array",
      default: undefined,
      required: false,
    },
    {
      name: "filter-parameters",
      description: "_A_GET_PROPS_FILTER_PARAMETERS_DESCRIPTION_",
      type: "Object / String / Number / Boolean / Array",
      default: undefined,
      required: false,
    },
    {
      name: "key-label",
      description: "_A_GET_PROPS_KEY_LABEL_DESCRIPTION_",
      type: "String / Array",
      default: undefined,
      required: true,
    },
    {
      name: "replaced-with-default",
      description: "_A_GET_PROPS_REPLACED_WITH_DEFAULT_DESCRIPTION_",
      type: "String / Number / Boolean / Array / Object / Date / Function / Symbol",
      default: undefined,
      required: false,
    },
    {
      name: "tag",
      description: "_A_GET_PROPS_TAG_DESCRIPTION_",
      type: "String",
      default: "span",
      required: false,
    },
  ];

  return {
    dataProps,
  };
}
