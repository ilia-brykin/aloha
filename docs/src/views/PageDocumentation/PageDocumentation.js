import {
  computed,
  ref,
  watch,
} from "vue";

import {
  AInput,
  ALink,
  APageTabTitle,
  ATranslation,
  filterSearchHighlight,
  getTranslatedText,
} from "aloha-vue";

import {
  getDocumentationSections,
} from "../../documentation/sections";
import {
  getMenuSearchText,
} from "../../documentation/menuLabels";

export default {
  name: "PageDocumentation",
  components: { AInput, ALink, APageTabTitle, ATranslation },
  props: {
    sectionId: { type: String, required: true },
  },
  setup(props) {
    const sections = getDocumentationSections();
    const query = ref("");
    const section = computed(() => sections.find(item => item.id === props.sectionId));
    const groups = computed(() => {
      const searchModel = query.value.trim();
      const search = searchModel.toLocaleLowerCase();
      return section.value.groups.map(group => ({
        ...group,
        items: group.items
          .filter(item => `${ getTranslatedText({ placeholder: group.label }) } ${ getMenuSearchText(item) }`.toLocaleLowerCase().includes(search))
          .map(item => ({
            ...item,
            labelHtml: filterSearchHighlight(getTranslatedText({ placeholder: item.label }) ?? item.label, { searchModel, isHtml: true }),
          })),
      })).filter(group => group.items.length);
    });
    const count = computed(() => groups.value.reduce((total, group) => total + group.items.length, 0));
    watch(() => props.sectionId, () => {
      query.value = "";
    });
    return { section, query, groups, count };
  },
};
