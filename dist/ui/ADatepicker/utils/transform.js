import { isValidDate as e } from "./index.js";
// src/ui/ADatepicker/utils/transform.js
var t = {
	date: {
		value2date: (t) => e(t) ? new Date(t) : null,
		date2value: (e) => e
	},
	timestamp: {
		value2date: (t) => e(t) ? new Date(t) : null,
		date2value: (e) => e && new Date(e).getTime()
	}
};
export { t as transformDate };
