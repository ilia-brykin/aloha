import {
  computed,
  toRef,
} from "vue";

import {
  forEach,
} from "lodash-es";

export default function ColumnsAPI(props, data) {
  const columns = toRef(props, "columns");

  const columnsMapping = {
    name: {
      label: "_ALOHA_TABLE_COLUMN_NAME_",
      keyLabel: "name",
      sortId: "name",
      width: 180,
      grow: 0,
    },
    description: {
      label: "_ALOHA_TABLE_COLUMN_DESCRIPTION_",
      keyLabel: "description",
      sortId: "description",
      slot: "description",
    },
    type: {
      label: "_ALOHA_TABLE_COLUMN_TYPE_",
      keyLabel: "type",
      sortId: "type",
      width: 180,
      grow: 0,
    },
    values: {
      label: "_ALOHA_TABLE_COLUMN_VALUES_",
      keyLabel: "values",
      sortId: "values",
      width: 200,
      grow: 0,
    },
    default: {
      label: "_ALOHA_TABLE_COLUMN_DEFAULT_",
      keyLabel: "default",
      sortId: "default",
      width: 180,
      grow: 0,
    },
    plugin: {
      label: "_ALOHA_TABLE_COLUMN_PLUGIN_",
      keyLabel: "plugin",
      sortId: "plugin",
      width: 100,
      grow: 0,
      slot: "get",
      filter: "boolean",
    },
    since: {
      label: "_ALOHA_TABLE_COLUMN_SINCE_",
      keyLabel: "since",
      sortId: "since",
      width: 110,
      grow: 0,
    },
    example: {
      label: "_ALOHA_TABLE_COLUMN_EXAMPLE_",
      keyLabel: "hasExample",
      sortId: "hasExample",
      width: 110,
      grow: 0,
      slot: "example",
    },
    required: {
      label: "_ALOHA_TABLE_COLUMN_REQUIRED_",
      keyLabel: "required",
      sortId: "required",
      width: 100,
      grow: 0,
      slot: "get",
      filter: "boolean",
    },
  };

  // These columns are shown only if at least one row has a value.
  const columnsOptional = ["values", "plugin", "since", "example"];

  const columnsLocal = computed(() => {
    const COLUMNS = [];
    forEach(columns.value, columnId => {
      if (columnsOptional.includes(columnId) && !data.value.some(row => row[columnId === "example" ? "hasExample" : columnId])) {
        return;
      }
      if (columnsMapping[columnId]) {
        COLUMNS.push(columnsMapping[columnId]);
      }
    });
    return COLUMNS;
  });

  return {
    columnsLocal,
  };
}
