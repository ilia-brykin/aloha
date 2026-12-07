import {
  computed,
  onMounted,
  ref,
} from "vue";

import AlohaExample from "../../../../global/components/AlohaExample/AlohaExample.vue";
import {
  AFilters,
  ATranslation,
} from "aloha-vue";

import HtmlAPI from "./compositionAPI/HtmlAPI";
import JsAPI from "./compositionAPI/JsAPI";

export default {
  name: "PageFiltersRightContent",
  components: {
    AFilters,
    AlohaExample,
    ATranslation,
  },
  setup() {
    const {
      codeHtml,
    } = HtmlAPI();

    const {
      codeJs,
    } = JsAPI();

    const filters = [
      {
        type: "text",
        id: "city",
        label: "_A_FILTERS_RIGHT_EXAMPLE_CITY_",
      },
      {
        type: "checkbox",
        id: "country",
        label: "_A_FILTERS_RIGHT_EXAMPLE_COUNTRY_",
        keyId: "id",
        keyLabel: "label",
        data: [
          { id: "AT", label: "AT" },
          { id: "CH", label: "CH" },
          { id: "DE", label: "DE" },
        ],
      },
    ];

    const cities = [
      { name: "Berlin", country: "DE" },
      { name: "Bern", country: "CH" },
      { name: "Graz", country: "AT" },
      { name: "Hamburg", country: "DE" },
      { name: "Köln", country: "DE" },
      { name: "Wien", country: "AT" },
      { name: "Zürich", country: "CH" },
    ];

    const appliedModel = ref({});
    const isMounted = ref(false);

    const citiesFiltered = computed(() => {
      const CITY = (appliedModel.value.city || "").toLowerCase();
      const COUNTRIES = appliedModel.value.country || [];
      return cities.filter(city => {
        return city.name.toLowerCase().includes(CITY) &&
          (!COUNTRIES.length || COUNTRIES.includes(city.country));
      });
    });

    // The target of the teleport must exist before AFilters is rendered.
    onMounted(() => {
      isMounted.value = true;
    });

    return {
      appliedModel,
      citiesFiltered,
      codeHtml,
      codeJs,
      filters,
      isMounted,
    };
  },
};
