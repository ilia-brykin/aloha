import {
  h,
  withDirectives,
} from "vue";

import AFiltersAPI from "../compositionAPI/AFiltersAPI";

import ASafeHtml from "../directives/ASafeHtml";
import {
  isDev,
} from "../utils/isDev";
import {
  forEach,
  get,
  isArray,
  isFunction,
  isNil,
  isPlainObject,
  isUndefined,
  upperFirst,
} from "lodash-es";


// @vue/component
export default {
  name: "AGet",
  props: {
    keyLabel: {
      type: [String, Array],
      required: true,
      info: "Weg zu Informationen. Z.B.('a[0].b.c', 'vertrag.antrag_obj.pk', ['vertrag', aloha, 'pk'])",
    },
    data: {
      type: [String, Number, Boolean, Array, Object, Date, Function, Symbol],
      required: false,
      default: undefined,
      info: "Haupt-Objekt oder -Array, wo man sucht",
    },
    tag: {
      type: String,
      required: false,
      default: "span",
      info: "Semantisch-relevanter HTML-Tag.(span, div, ...)",
    },
    defaultValue: {
      type: [String, Number, Boolean, Array, Object, Date, Function, Symbol],
      required: false,
      default: undefined,
      info: "Standardwert, wenn Lodash-Funktion 'get' undefined zurückschickt",
    },
    filter: {
      type: [String, Array],
      required: false,
      default: undefined,
      info: "Name des Filters oder Array von Filtern, die nacheinander angewendet werden: ['fileSize', { name: 'float', parameters: { digits: 1 } }]",
    },
    filterParameters: {
      type: [Object, String, Number, Boolean, Array],
      required: false,
      default: undefined,
      info: "Parameter des Filters. Bei einem Array von Filtern: Array mit Parametern in der gleichen Reihenfolge",
    },
    replacedWithDefault: {
      type: [String, Number, Boolean, Array, Object, Date, Function, Symbol],
      required: false,
      default: undefined,
      info: "Wenn das Wert, das Lodash-Funktion 'get' zurückschickt, === this.replacedWithDefault, dann this.defaultValue",
    },
  },
  setup() {
    const filters = AFiltersAPI();

    return filters;
  },
  computed: {
    valueLocal() {
      let value = get(this.data, this.keyLabelLocal);
      if (isNil(value)) {
        value = this.defaultValue;
      }
      if (this.isValueEqualsWithValueThenDefaultValue(value)) {
        return this.defaultValue;
      }
      if (this.filtersLocal.length) {
        return this.applyFilters(value);
      }
      return value;
    },

    filtersLocal() {
      const FILTERS = isArray(this.filter) ? this.filter : [this.filter];
      return FILTERS
        .map((filter, index) => {
          const ITEM = isPlainObject(filter) ? filter : { name: filter };
          const PARAMETERS = ITEM.parameters ??
            (isArray(this.filter) ?
              (isArray(this.filterParameters) ? this.filterParameters[index] : undefined) :
              this.filterParameters);
          return {
            name: ITEM.name,
            parameters: PARAMETERS,
          };
        })
        .filter(filter => filter.name);
    },

    keyLabelLocal() {
      if (isArray(this.keyLabel)) {
        return this.keyLabel.join(".");
      }
      return this.keyLabel;
    },
  },
  methods: {
    applyFilters(value) {
      let result = value;
      forEach(this.filtersLocal, ({ name, parameters }) => {
        const FILTER_FUNCTION_NAME = `filter${ upperFirst(name) }`;
        if (isFunction(this[FILTER_FUNCTION_NAME])) {
          result = this[FILTER_FUNCTION_NAME](result, parameters);
        } else if (isDev()) {
          console.warn(`filter "${ FILTER_FUNCTION_NAME }" ist not defined`);
        }
      });
      return result;
    },

    isValueEqualsWithValueThenDefaultValue(value) {
      if (isUndefined(this.replacedWithDefault)) {
        return false;
      }
      let isEquals = false;
      if (isArray(this.replacedWithDefault)) {
        forEach(this.replacedWithDefault, item => {
          if (item === value) {
            isEquals = true;
            return false;
          }
        });
      } else if (this.replacedWithDefault === value) {
        isEquals = true;
      }
      return isEquals;
    },
  },
  render() {
    return withDirectives(h(this.tag), [
      [ASafeHtml, this.valueLocal],
    ]);
  },
};
