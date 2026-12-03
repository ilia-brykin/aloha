import {
  computed,
  ref,
} from "vue";

import * as Aloha from "aloha-vue";
import AlohaExample from "../AlohaExample/AlohaExample.vue";

import {
  uniqueId,
} from "lodash-es";

export default {
  name: "AlohaTranslationVisibilityExample",
  components: {
    AlohaExample,
    ASwitch: Aloha.ASwitch,
    ATranslation: Aloha.ATranslation,
  },
  props: {
    componentName: { type: String, required: true },
    isField: { type: Boolean, default: false },
  },
  setup(props) {
    const hide = ref(true);
    const hideHelp = ref(true);
    const hideDescription = ref(true);
    const id = uniqueId("translation_example_");
    const componentLocal = computed(() => Aloha[props.componentName]);
    const description = computed(() => props.isField ? "_DOCS_TRANSLATION_FIELD_DESCRIPTION_" : "_DOCS_TRANSLATION_COMPONENT_DESCRIPTION_");
    const hasDescription = computed(() => !!componentLocal.value.props.labelDescription);
    const cases = [
      { id: "present", key: "_DOCS_TRANSLATION_AVAILABLE_", label: "_DOCS_TRANSLATION_CASE_PRESENT_" },
      { id: "missing", key: "_DOCS_TRANSLATION_MISSING_", label: "_DOCS_TRANSLATION_CASE_MISSING_" },
      { id: "empty", key: "_DOCS_TRANSLATION_EMPTY_", label: "_DOCS_TRANSLATION_CASE_EMPTY_" },
    ];
    const propsUsed = computed(() => props.isField
? [
  "hide-help-text-without-translation",
  ...(hasDescription.value ? ["hide-label-description-without-translation"] : []),
]
: ["hide-without-translation"]);
    const exampleProps = item => {
      if (props.isField) {
        return {
          id: `${ id }_${ item.id }`,
          label: "_DOCS_TRANSLATION_FIELD_LABEL_",
          labelPosition: "top",
          helpText: item.key,
          labelDescription: hasDescription.value ? item.key : undefined,
          hideHelpTextWithoutTranslation: hideHelp.value,
          hideLabelDescriptionWithoutTranslation: hideDescription.value,
          ...(props.componentName === "AFormElement" ? { type: "text" } : {}),
          ...(props.componentName === "AValidatedJson" ? { mode: "single", required: true } : {}),
        };
      }
      return {
        ...(props.componentName === "ADisclosure" ? { textLess: item.key, textMore: item.key } : { text: item.key }),
        hideWithoutTranslation: hide.value,
        ...(props.componentName === "AElement" ? { type: "button" } : {}),
        ...(["AElement", "AButton", "ALink"].includes(props.componentName) ? { class: "a_btn a_btn_primary" } : {}),
        ...(props.componentName === "ALink" ? { to: { name: "PageStart" } } : {}),
        ...(props.componentName === "AAlert" ? { isVisible: true, closable: true, showIcon: true, type: "info" } : {}),
        ...(props.componentName === "AShowMore" ? { height: 24 } : {}),
      };
    };
    const tag = computed(() => props.componentName.replace(/^A/, "a-").replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase());
    const codeHtml = computed(() => cases.map(item => {
      const attrs = props.isField
? [
  "  label=\"Field\"",
  "  label-position=\"top\"",
  `  help-text="${ item.key }"`,
  ...(hasDescription.value ? [`  label-description="${ item.key }"`] : []),
  "  hide-help-text-without-translation",
  ...(hasDescription.value ? ["  hide-label-description-without-translation"] : []),
  ...(props.componentName === "AValidatedJson" ? ["  mode=\"single\"", "  required"] : []),
  ...(props.componentName === "AFormElement" ? ["  type=\"text\""] : []),
]
: [
  ...(props.componentName === "ADisclosure" ? [`  text-less="${ item.key }"`, `  text-more="${ item.key }"`] : [`  text="${ item.key }"`]),
  "  hide-without-translation",
  ...(props.componentName === "AElement" ? ["  type=\"button\""] : []),
  ...(props.componentName === "ALink" ? ["  to=\"/\""] : []),
  ...(props.componentName === "AAlert" ? ["  :is-visible=\"true\""] : []),
];
      return `<${ tag.value }\n${ attrs.join("\n") }\n/>`;
    }).join("\n"));
    const codeJs = `import { updateI18nForLanguage } from "aloha-vue";

updateI18nForLanguage({
  language: "en",
  i18n: {
    _DOCS_TRANSLATION_AVAILABLE_: "This translation exists.",
    _DOCS_TRANSLATION_EMPTY_: "",
    // _DOCS_TRANSLATION_MISSING_ is deliberately absent.
  },
});`;
    return { cases, codeHtml, codeJs, componentLocal, description, exampleProps, hasDescription, hide, hideHelp, hideDescription, propsUsed };
  },
};
