import e from "../../compositionAPI/AMobileAPI.js";
import { iconPluginOptions as t } from "../../plugins/AIconPlugin.js";
import { computed as n, toRef as r } from "vue";
import { isNil as i, isPlainObject as a, isString as o } from "lodash-es";
//#region src/AIcon/compositionAPI/IconAPI.js
function s(s) {
	let c = r(s, "icon"), { isMobileWidth: l } = e(), u = n(() => a(c.value) ? l.value ? c.value.mobile : c.value.desktop : c.value), d = n(() => !i(u.value) && u.value !== ""), f = n(() => {
		let e = u.value;
		return !!(o(e) && e.trim().startsWith("<svg"));
	});
	return {
		hasIcon: d,
		iconSvg: n(() => f.value ? u.value : t.value.icons[u.value] || t.value.icons._NoImage),
		isIconSvg: f
	};
}
//#endregion
export { s as default };
