import { iconPluginOptions as e } from "../../../plugins/AIconPlugin.js";
import { computed as t, toRef as n } from "vue";
import { cloneDeep as r, forEach as i } from "lodash-es";
//#region src/ui/ASelectIcon/compositionAPI/IconsAPI.js
function a(a) {
	let o = n(a, "data"), s = t(() => {
		let t = r(e.value.icons);
		delete t.Aloha, delete t._NoImage;
		let n = [];
		return i(t, (e, t) => {
			n.push({
				value: t,
				label: t
			});
		}), n;
	});
	return { iconsLocal: t(() => o.value || s.value) };
}
//#endregion
export { a as default };
