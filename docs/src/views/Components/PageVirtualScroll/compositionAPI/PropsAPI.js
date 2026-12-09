export default function PropsAPI() {
  const dataProps = [
    {
      name: "is-virtual",
      description: "_A_VIRTUAL_SCROLL_PROPS_IS_VIRTUAL_DESCRIPTION_",
      type: "Boolean",
      default: false,
      required: false,
    },
    {
      name: "virtual-min-items",
      description: "_A_VIRTUAL_SCROLL_PROPS_VIRTUAL_MIN_ITEMS_DESCRIPTION_",
      type: "Number",
      default: 100,
      required: false,
    },
    {
      name: "virtual-item-size",
      description: "_A_VIRTUAL_SCROLL_PROPS_VIRTUAL_ITEM_SIZE_DESCRIPTION_",
      type: "Number",
      default: undefined,
      required: false,
    },
    {
      name: "virtual-overscan",
      description: "_A_VIRTUAL_SCROLL_PROPS_VIRTUAL_OVERSCAN_DESCRIPTION_",
      type: "Number",
      default: 5,
      required: false,
    },
    {
      name: "virtual-height",
      description: "_A_VIRTUAL_SCROLL_PROPS_VIRTUAL_HEIGHT_DESCRIPTION_",
      type: "Number / String",
      default: undefined,
      required: false,
    },
  ];

  return {
    dataProps,
  };
}
