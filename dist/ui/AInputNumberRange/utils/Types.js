import { forEach as e } from "lodash-es";
//#region src/ui/AInputNumberRange/utils/Types.js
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
//#endregion
export { t as default, r as typesMapInputNumberRange };
