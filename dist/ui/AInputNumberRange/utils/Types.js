import { forEach as e } from "lodash-es";
// src/ui/AInputNumberRange/utils/Types.js
var t = [
	"numberRange",
	"integerNonNegativeRange",
	"integerPositiveRange",
	"integerRange"
], n = {};
e(t, (e) => {
	n[e] = !0;
});
var r = n;
export { t as default, r as typesMapInputNumberRange };
