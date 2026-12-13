import { computed as e, toRef as t } from "vue";
import { castArray as n } from "lodash-es";
//#region src/ACarousel/compositionAPI/ClassAPI.js
function r(r, { slideDirection: i = e(() => "next") }) {
	let a = t(r, "arrowsPlacement"), o = t(r, "arrowsTrigger"), s = t(r, "direction"), c = t(r, "height"), l = t(r, "indicatorsPlacement"), u = t(r, "motionBlur"), d = t(r, "transition"), f = t(r, "type"), p = e(() => l.value ? `a_carousel_tabs_${l.value}` : void 0), m = e(() => a.value ? `a_carousel_arrows_${a.value}` : void 0), h = e(() => {
		let e = n(o.value);
		if (!e.includes("always")) return e.map((e) => `a_carousel_trigger_${e}`).join(" ");
	});
	return {
		carouselClass: e(() => [
			"a_carousel",
			`a_carousel_${s.value}`,
			`a_carousel_transition_${d.value}`,
			`a_carousel_direction_${i.value}`,
			p.value,
			m.value,
			h.value,
			{
				a_carousel_card: f.value === "card",
				a_carousel_motion_blur: u.value,
				a_carousel_height_fixed: !!c.value && c.value !== "auto"
			}
		]),
		itemsStyle: e(() => {
			if (c.value && c.value !== "auto") return { height: c.value };
		})
	};
}
//#endregion
export { r as default };
