import { AVATAR_GROUP_KEY as e } from "../const/index.js";
import { getPropDefault as t } from "../../plugins/AComponentsPlugin.js";
import { computed as n, inject as r, toRef as i } from "vue";
import { isNumber as a } from "lodash-es";
// src/AAvatar/compositionAPI/SizeAPI.js
function o(o) {
	let s = i(o, "shape"), c = i(o, "size"), l = r(e, void 0), u = n(() => c.value ?? l?.size.value ?? t({
		componentName: "AAvatar",
		propName: "size",
		defaultValue: "medium"
	}));
	return {
		shapeLocal: n(() => s.value ?? l?.shape.value ?? t({
			componentName: "AAvatar",
			propName: "shape",
			defaultValue: "circle"
		})),
		sizeClass: n(() => a(u.value) ? void 0 : `a_avatar_${u.value}`),
		sizeStyle: n(() => a(u.value) ? { "--a_avatar_size": `${u.value}px` } : void 0)
	};
}
export { o as default };
