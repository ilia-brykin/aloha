import { AFormPluginOptions as e } from "../plugins/AFormPlugin.js";
import t from "./AGroup/AGroup.js";
import n from "./AFieldset/AFieldset.js";
//#region src/ui/AUiContainerComponents.js
var r = Object.defineProperties({}, {
	fieldset: {
		get: () => n,
		enumerable: !0,
		configurable: !0
	},
	group: {
		get: () => t,
		enumerable: !0,
		configurable: !0
	}
});
Object.entries(e.containerComponents || {}).forEach(([e, t]) => {
	Object.defineProperty(r, e, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	});
});
//#endregion
export { r as default };
