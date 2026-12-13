import { getPropDefault as e } from "../../plugins/AComponentsPlugin.js";
import { AVATAR_GROUP_KEY as t } from "../const/index.js";
import { computed as n, inject as r, toRef as i } from "vue";
import { isNumber as a } from "lodash-es";
//#region src/AAvatar/compositionAPI/SizeAPI.js
function o(o) {
	let s = i(o, "shape"), c = i(o, "size"), l = r(t, void 0), u = n(() => c.value ?? l?.size.value ?? e({
		componentName: "AAvatar",
		propName: "size",
		defaultValue: "medium"
	}));
	return {
		shapeLocal: n(() => s.value ?? l?.shape.value ?? e({
			componentName: "AAvatar",
			propName: "shape",
			defaultValue: "circle"
		})),
		sizeClass: n(() => a(u.value) ? void 0 : `a_avatar_${u.value}`),
		sizeStyle: n(() => a(u.value) ? { "--a_avatar_size": `${u.value}px` } : void 0)
	};
}
//#endregion
export { o as default };
