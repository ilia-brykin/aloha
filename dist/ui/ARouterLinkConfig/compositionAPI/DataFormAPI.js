import { computed as e, toRef as t } from "vue";
//#region src/ui/ARouterLinkConfig/compositionAPI/DataFormAPI.js
function n(n, { changeQueryModel: r = () => {}, changeRouteModel: i = () => {}, changeTargetModel: a = () => {}, childrenForParam: o = e(() => []), hasParam: s = e(() => !1), htmlIdLocal: c = e(() => ""), routesLocal: l = e(() => []) }) {
	let u = t(n, "attributesRoute"), d = t(n, "helpTextParam"), f = t(n, "helpTextQuery"), p = t(n, "helpTextRoute"), m = t(n, "helpTextTarget"), h = t(n, "keyIdRoute"), g = t(n, "keyLabelCallbackRoute"), _ = t(n, "keyLabelRoute"), v = t(n, "labelParam"), y = t(n, "labelQuery"), b = t(n, "labelRoute"), x = t(n, "labelTarget"), S = t(n, "modelValue"), C = t(n, "readonlyDefaultParam"), w = t(n, "readonlyDefaultQuery"), T = t(n, "readonlyDefaultRoute"), E = t(n, "readonlyDefaultTarget"), D = t(n, "required"), O = t(n, "sortOrderRoute"), k = t(n, "targets");
	return { dataFormChildren: e(() => [
		{
			id: "route",
			change: i,
			data: l.value,
			deselectable: !0,
			helpText: p.value,
			idPrefix: c.value,
			labelPosition: "top",
			keyId: h.value,
			keyLabel: _.value,
			keyLabelCallback: g.value,
			label: b.value,
			readonlyDefault: T.value,
			required: D.value,
			search: !0,
			sortOrder: O.value,
			type: "select",
			...u.value
		},
		{
			id: "param",
			children: o.value,
			helpText: d.value,
			idPrefix: c.value,
			isRender: s.value,
			label: v.value,
			readonlyDefault: C.value,
			required: D.value,
			type: "fieldset"
		},
		{
			isHide: !S.value?.route,
			id: "query",
			change: r,
			heightCss: "100px",
			helpText: f.value,
			idPrefix: c.value,
			label: y.value,
			readonlyDefault: w.value,
			type: "json"
		},
		{
			isHide: !S.value?.route,
			id: "target",
			change: a,
			data: k.value,
			deselectable: !0,
			helpText: m.value,
			idPrefix: c.value,
			labelPosition: "top",
			keyId: "id",
			keyLabel: "label",
			label: x.value,
			readonlyDefault: E.value,
			translateData: !0,
			type: "select"
		}
	]) };
}
//#endregion
export { n as default };
