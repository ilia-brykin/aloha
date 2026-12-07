export default function PropsAPI() {
  const dataProps = [
    {
      name: "applied-model",
      description: "_A_FILTERS_RIGHT_PROPS_APPLIED_MODEL_DESCRIPTION_",
      type: "Object",
      default: "() => ({})",
      required: false,
    },
    {
      name: "disabled",
      description: "_A_UI_PROPS_DISABLED_DESCRIPTION_",
      type: "Boolean",
      default: false,
      required: false,
    },
    {
      name: "exclude-render-attributes",
      description: "_A_UI_PROPS_EXCLUDE_RENDER_ATTRIBUTES_DESCRIPTION_",
      type: "Array",
      default: "() => []",
      required: false,
    },
    {
      name: "filter-center-btn-close-all-class",
      description: "_A_FILTERS_PROPS_FILTER_CENTER_BTN_CLOSE_ALL_CLASS_DESCRIPTION_",
      type: "String / Object",
      default: "a_btn a_btn_link a_btn_small",
      required: false,
    },
    {
      name: "filter-center-btn-close-class",
      description: "_A_FILTERS_PROPS_FILTER_CENTER_BTN_CLOSE_CLASS_DESCRIPTION_",
      type: "String / Object",
      default: "a_btn a_btn_secondary",
      required: false,
    },
    {
      name: "filter-center-btn-go-to-class",
      description: "_A_FILTERS_PROPS_FILTER_CENTER_BTN_GO_TO_CLASS_DESCRIPTION_",
      type: "String / Object",
      default: "a_btn a_btn_secondary",
      required: false,
    },
    {
      name: "filter-center-btn-not-close-class",
      description: "_A_FILTERS_PROPS_FILTER_CENTER_BTN_NOT_CLOSE_CLASS_DESCRIPTION_",
      type: "String / Object",
      default: "a_btn a_btn_secondary",
      required: false,
    },
    {
      name: "filters",
      description: "_A_FILTERS_PROPS_FILTERS_DESCRIPTION_",
      type: "Array",
      default: "() => []",
      required: false,
    },
    {
      name: "id",
      description: "_A_UI_PROPS_ID_DESCRIPTION_",
      type: "String",
      default: "() => uniqueId(\"a_filters_\")",
      required: false,
    },
    {
      name: "skeleton",
      description: "_ALOHA_PROP_SKELETON_",
      type: "Boolean / Object",
      default: "false",
      required: false,
      since: "3.0.0",
    },
    {
      name: "view",
      description: "_A_FILTERS_PROPS_VIEW_DESCRIPTION_",
      type: "\"top\" / \"right\"",
      default: "\"top\"",
      required: false,
    },
    {
      name: "view-right-teleport-selector",
      description: "_A_FILTERS_PROPS_VIEW_RIGHT_TELEPORT_SELECTOR_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
    },
  ];

  const dataFilterOptions = [
    {
      name: "id",
      description: "_A_FILTERS_OPTIONS_ID_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: true,
    },
    {
      name: "type",
      description: "_A_FILTERS_OPTIONS_TYPE_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: true,
    },
    {
      name: "label",
      description: "_A_FILTERS_OPTIONS_LABEL_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
    },
    {
      name: "children",
      description: "_A_FILTERS_OPTIONS_CHILDREN_DESCRIPTION_",
      type: "Array",
      default: undefined,
      required: false,
    },
    {
      name: "hasNotClose",
      description: "_A_FILTERS_OPTIONS_HAS_NOT_CLOSE_DESCRIPTION_",
      type: "Boolean",
      default: false,
      required: false,
    },
    {
      name: "hideFilterCenter",
      description: "_A_FILTERS_OPTIONS_HIDE_FILTER_CENTER_DESCRIPTION_",
      type: "Boolean",
      default: false,
      required: false,
    },
    {
      name: "slotName",
      description: "_A_FILTERS_OPTIONS_SLOT_NAME_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
    },
    {
      name: "...",
      description: "_A_FILTERS_OPTIONS_OTHER_DESCRIPTION_",
      type: "",
      default: undefined,
      required: false,
    },
  ];

  return {
    dataFilterOptions,
    dataProps,
  };
}
