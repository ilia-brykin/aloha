export default function PropsAPI() {
  const dataProps = [
    {
      name: "hide-help-text-without-translation",
      description: "_DOCS_TRANSLATION_HIDE_HELP_PROP_",
      type: "Boolean",
      default: false,
      required: false,
    },
    {
      name: "hide-label-description-without-translation",
      description: "_DOCS_TRANSLATION_HIDE_DESCRIPTION_PROP_",
      type: "Boolean",
      default: false,
      required: false,
    },

    {
      name: "alert-class",
      description: "_A_ALERT_PROPS_ALERT_CLASS_DESCRIPTION_",
      type: "String / Object",
      default: undefined,
      required: false,
    },
    {
      name: "alert-content-class",
      description: "_A_ALERT_PROPS_ALERT_CONTENT_CLASS_DESCRIPTION_",
      type: "String / Object",
      default: undefined,
      required: false,
    },
    {
      name: "btn-close-attributes",
      description: "_A_ALERT_PROPS_BTN_CLOSE_ATTRIBUTES_DESCRIPTION_",
      type: "Object",
      default: "{}",
      required: false,
    },
    {
      name: "closable",
      description: "_A_ALERT_PROPS_CLOSABLE_DESCRIPTION_",
      type: "Boolean",
      default: false,
      required: false,
    },
    {
      name: "show-icon",
      description: "_A_ALERT_PROPS_SHOW_ICON_DESCRIPTION_",
      type: "Boolean",
      default: false,
      required: false,
    },
    {
      name: "html",
      description: "_A_ALERT_PROPS_HTML_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
    },
    {
      name: "icon",
      description: "_A_ALERT_PROPS_ICON_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
    },
    {
      name: "icon-class",
      description: "_A_ALERT_PROPS_ICON_CLASS_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
    },
    {
      name: "is-visible",
      description: "_A_ALERT_PROPS_IS_VISIBLE_DESCRIPTION_",
      type: "Boolean",
      default: false,
      required: false,
    },
    {
      name: "removeAlertOnClose",
      description: "_A_ALERT_PROPS_REMOVE_ALERT_ON_CLOSE_DESCRIPTION_",
      type: "Boolean",
      default: false,
      required: false,
    },
    {
      name: "safe-html",
      description: "_A_ALERT_PROPS_SAFE_HTML_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
    },
    {
      name: "text",
      description: "_A_ALERT_PROPS_TEXT_DESCRIPTION_",
      type: "String",
      default: undefined,
      required: false,
    },
    {
      name: "text-close",
      description: "_A_ALERT_PROPS_TEXT_CLOSE_DESCRIPTION_",
      type: "String",
      default: "_A_ALERT_CLOSE_",
      required: false,
    },
    {
      name: "type",
      description: "_A_ALERT_PROPS_TYPE_DESCRIPTION_",
      type: "String",
      default: "danger",
      required: false,
    },
  ];

  return {
    dataProps,
  };
}
