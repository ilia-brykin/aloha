import {
  computed,
  nextTick,
  onMounted,
  ref,
  toRef,
} from "vue";
import {
  useRoute,
} from "vue-router";

import {
  getTranslatedText,
} from "../../../../../../src/ATranslation/compositionAPI/UtilsAPI";

import propsMeta from "../../../propsMeta.json";
import {
  cloneDeep,
  forEach,
} from "lodash-es";

const EXAMPLE_SELECTOR = ".aloha_example";

export default function DataAPI(props) {
  const data = toRef(props, "data");
  const tableLabel = toRef(props, "tableLabel");

  const route = useRoute();

  const examplesProps = ref([]);

  // The component of the table: the label of the table (ASkeletonItem) or the name of the page (PageList -> AList).
  const componentName = computed(() => {
    if (propsMeta[tableLabel.value]) {
      return tableLabel.value;
    }
    const PAGE_NAME = route?.name;
    if (typeof PAGE_NAME === "string" && PAGE_NAME.startsWith("Page")) {
      return `A${ PAGE_NAME.slice(4) }`;
    }
    return undefined;
  });

  const readExamplesProps = () => {
    const PROPS = [];
    document.querySelectorAll(`${ EXAMPLE_SELECTOR } dd strong`).forEach(element => {
      PROPS.push(element.textContent.trim());
    });
    examplesProps.value = PROPS;
  };

  onMounted(() => {
    nextTick(readExamplesProps);
  });

  const dataTranslated = computed(() => {
    const DATA = cloneDeep(data.value);
    const META = propsMeta[componentName.value] || {};

    forEach(DATA, item => {
      item.description = getTranslatedText({
        placeholder: item.description,
      });
      const META_PROP = META[item.name] || {};
      if (item.values === undefined && META_PROP.values) {
        item.values = META_PROP.values;
      }
      if (item.plugin === undefined && META_PROP.plugin) {
        item.plugin = true;
      }
      item.hasExample = examplesProps.value.includes(item.name);
    });

    return DATA;
  });

  const goToExample = name => {
    let target;
    document.querySelectorAll(EXAMPLE_SELECTOR).forEach(element => {
      if (!target && [...element.querySelectorAll("dd strong")].some(strong => strong.textContent.trim() === name)) {
        target = element;
      }
    });
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.focus({ preventScroll: true });
    }
  };

  return {
    dataTranslated,
    goToExample,
  };
}
