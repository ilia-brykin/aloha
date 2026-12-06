import { computed as e, toRef as t } from "vue";
//#region src/AElement/compositionAPI/AttributesAPI.js
var n = {
	button: !0,
	submit: !0,
	reset: !0
};
function r(r, { isRouterLink: i = e(() => !1), tagLocal: a = e(() => "") }) {
	let o = t(r, "disabled"), s = t(r, "href"), c = t(r, "target"), l = t(r, "to"), u = t(r, "type"), d = e(() => {
		if (a.value === "button" && n[u.value]) return u.value;
	});
	return {
		toHrefAttributes: e(() => i.value ? {
			target: c.value,
			to: l.value
		} : o.value ? {} : {
			href: s.value,
			target: c.value
		}),
		typeAttribut: d
	};
}
//#endregion
export { r as default };
