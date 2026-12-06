import e from "../AIcon/Icons/Aloha.js";
import t from "../AIcon/Icons/_NoImage.js";
import { ref as n } from "vue";
//#region src/plugins/AIconPlugin.js
var r = n({ icons: {
	_NoImage: t,
	Aloha: e
} }), i = { install: (e, { icons: t = {} } = {}) => {
	r.value.icons = {
		...r.value.icons,
		...t
	};
} };
//#endregion
export { i as default, r as iconPluginOptions };
