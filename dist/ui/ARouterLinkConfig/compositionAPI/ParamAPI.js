import { computed as e, toRef as t } from "vue";
import { forEach as n } from "lodash-es";
//#region src/ui/ARouterLinkConfig/compositionAPI/ParamAPI.js
function r(r, { changeParamModel: i = () => {}, htmlIdLocal: a = e(() => ""), routePathKeyByKeyId: o = e(() => ({})) }) {
	let s = t(r, "modelValue"), c = t(r, "required"), l = (e) => {
		let t = /:([a-zA-Z0-9_]+)/g, n = [], r;
		for (; (r = t.exec(e)) !== null;) n.push(r[1]);
		return n;
	}, u = e(() => s.value?.route ? l(o.value[s.value.route]) : []), d = e(() => u.value.length > 0);
	return {
		childrenForParam: e(() => {
			let e = [];
			return n(u.value, (t) => {
				let n = {
					id: `param.${t}`,
					change: ({ model: e }) => i({
						model: e,
						id: t
					}),
					label: t,
					type: "text",
					idPrefix: a.value,
					required: c.value
				};
				e.push(n);
			}), e;
		}),
		hasParam: d
	};
}
//#endregion
export { r as default };
