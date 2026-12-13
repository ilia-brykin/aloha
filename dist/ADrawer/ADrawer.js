import e from "../AModal/AModal.js";
import { h as t } from "vue";
import { isPlainObject as n } from "lodash-es";
//#region src/ADrawer/ADrawer.js
var r = {
	name: "ADrawer",
	props: {
		...e.props,
		placement: {
			type: String,
			required: !1,
			default: "right",
			validator: (e) => ["left", "right"].includes(e)
		}
	},
	render() {
		let { placement: r, modalClass: i, ...a } = this.$props, o = n(i) ? Object.keys(i).filter((e) => i[e]).join(" ") : i || "";
		return t(e, {
			...a,
			modalClass: `a_drawer a_drawer_${r} ${o}`.trim()
		}, this.$slots);
	}
};
//#endregion
export { r as default };
