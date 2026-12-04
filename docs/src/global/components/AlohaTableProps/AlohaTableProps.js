import {
  AButton,
  ATable,
} from "aloha-vue";

import ColumnsAPI from "./compositionAPI/ColumnsAPI";
import DataAPI from "./compositionAPI/DataAPI";

export default {
  name: "AlohaTableProps",
  components: {
    AButton,
    ATable,
  },
  props: {
    tableLabel: {
      type: String,
      required: false,
      default: "Props",
    },
    data: {
      type: Array,
      required: true,
    },
    columns: {
      type: Array,
      required: false,
      default: () => [
        "name",
        "type",
        "values",
        "default",
        "plugin",
        "required",
        "since",
        "example",
        "description",
      ],
    },
  },
  setup(props) {
    const {
      dataTranslated,
      goToExample,
    } = DataAPI(props);

    const {
      columnsLocal,
    } = ColumnsAPI(props, dataTranslated);

    return {
      columnsLocal,
      dataTranslated,
      goToExample,
    };
  },
};
