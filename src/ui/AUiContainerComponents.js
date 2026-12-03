import AFieldset from "./AFieldset/AFieldset";
import AGroup from "./AGroup/AGroup";

import {
  AFormPluginOptions,
} from "../plugins/AFormPlugin";

/*
 * The components are read when they are needed (spread of the object), not when this module is evaluated:
 * AFieldset and AGroup import each other and this module.
 */
const CONTAINER_COMPONENTS = Object.defineProperties({}, {
  fieldset: { get: () => AFieldset, enumerable: true, configurable: true },
  group: { get: () => AGroup, enumerable: true, configurable: true },
});
// The components of the plugin win, as before
Object.entries(AFormPluginOptions.containerComponents || {}).forEach(([key, component]) => {
  Object.defineProperty(CONTAINER_COMPONENTS, key, { value: component, enumerable: true, configurable: true, writable: true });
});

export default CONTAINER_COMPONENTS;
