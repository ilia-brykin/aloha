import e from "./AFieldset/AFieldset.js";
import t from "./AGroup/AGroup.js";
import { AFormPluginOptions as n } from "../plugins/AFormPlugin.js";
// src/ui/AUiContainerComponents.js
var r = Object.defineProperties({}, {
	fieldset: {
		get: () => e,
		enumerable: !0,
		configurable: !0
	},
	group: {
		get: () => t,
		enumerable: !0,
		configurable: !0
	}
});
Object.entries(n.containerComponents || {}).forEach(([e, t]) => {
	Object.defineProperty(r, e, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	});
});
export { r as default };
