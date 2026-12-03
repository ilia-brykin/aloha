import {
  ref,
  watch,
} from "vue";

import {
  AButton,
  AInput,
  ALink,
  APageTabTitle,
  ASwitch,
  ATranslation,
} from "aloha-vue";

import {
  getDocumentationSections,
} from "../../documentation/sections";

export default {
  name: "PageStart",
  components: { AButton, AInput, ALink, APageTabTitle, ASwitch, ATranslation },
  setup() {
    const sections = getDocumentationSections();
    const projectName = ref("Aloha");
    const notifications = ref(true);
    const saved = ref(false);
    const hue = ref(211);
    const themes = [
      { hue: 211, label: "_DOCS_BLUE_" },
      { hue: 155, label: "_DOCS_GREEN_" },
      { hue: 274, label: "_DOCS_VIOLET_" },
    ];
    const features = [
      { id: "forms", title: "_DOCS_FORMS_TITLE_", description: "_DOCS_FORMS_DESCRIPTION_", route: "PageForm", code: "AForm" },
      { id: "tables", title: "_DOCS_TABLES_TITLE_", description: "_DOCS_TABLES_DESCRIPTION_", route: "PageTableComplex", code: "ATable" },
      { id: "theming", title: "_DOCS_THEMING_TITLE_", description: "_DOCS_THEMING_DESCRIPTION_", route: "PageTheming", code: "--a_color_primary" },
    ];
    watch([projectName, notifications, hue], () => {
      saved.value = false;
    });
    const savePreview = () => {
      saved.value = true;
    };
    return { sections, projectName, notifications, saved, hue, themes, features, savePreview };
  },
};
