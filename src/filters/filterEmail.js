import {
  isNil,
  isString,
} from "lodash-es";

/**
 * Generates an HTML anchor tag with a mailto link.
 * Returns an empty string if the value is not a string with a valid email address format.
 *
 * @param {string} value - The email address to be used as the link
 * @param {Object} [options] - Optional parameters
 * @param {string} [options.linkClass] - The CSS class to be applied to the anchor tag
 *
 * @returns {string} The generated HTML anchor tag, or an empty string for an invalid value.
 */
export default function(value, { linkClass } = {}) {
  if (isNil(value) ||
    value === "" ||
    !isString(value) ||
    !/^\S+@\S+\.\S+$/.test(value)) {
    return "";
  }
  let classAttribut = "";
  if (linkClass) {
    classAttribut = ` class="${ linkClass }"`;
  }
  return `<a href="mailto:${ value }"${ classAttribut }>${ value }</a>`;
}
