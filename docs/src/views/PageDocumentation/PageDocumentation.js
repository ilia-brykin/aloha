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
} from "aloha-vue";

import {
  getDocumentationSections,
} from "../../documentation/sections";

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
      const search = query.value.trim().toLocaleLowerCase();
      return section.value.groups.map(group => ({
        ...group,
        items: group.items.filter(item => `${ group.label } ${ item.label } ${ item.to.name }`.toLocaleLowerCase().includes(search)),
      })).filter(group => group.items.length);
    });
    const count = computed(() => groups.value.reduce((total, group) => total + group.items.length, 0));
    watch(() => props.sectionId, () => {
      query.value = "";
    });
    return { section, query, groups, count };
  },
};
