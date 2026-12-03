import {
  computed,
} from "vue";

import {
  isMobileWidth,
} from "../../compositionAPI/AMobileAPI";
import {
  isPlaceholderTranslate,
} from "./UtilsAPI";
import {
  timeTranslationLastChanged,
  translation,
} from "./ATranslationAPI";

import {
  isArray,
  isPlainObject,
} from "lodash-es";

const forCurrentDevice = value => isPlainObject(value) ?
  value[isMobileWidth.value ? "mobile" : "desktop"]
: value;

// Match ATranslation's precedence, including arrays and responsive values.
export function getTranslationContent({ text, safeHtml, html }) {
  const isProvided = value => isArray(value) ? value.length > 0 : forCurrentDevice(value) !== undefined;
  return isProvided(text) ? text : isProvided(safeHtml) ? safeHtml : html;
}

export function hasMissingTranslation(values) {
  if (!timeTranslationLastChanged.value) {
    return false;
  }
  return values.some(value => [].concat(forCurrentDevice(value)).some(text => {
    if (!isPlaceholderTranslate(text)) {
      return false;
    }
    const translated = translation?.[text];
    return translated === undefined || translated === null || translated === "";
  }));
}

export default function MissingTranslationAPI(props, {
  values = () => [getTranslationContent(props)],
} = {}) {
  return {
    hasMissingTranslation: computed(() => !!props.hideWithoutTranslation && hasMissingTranslation(values())),
  };
}
