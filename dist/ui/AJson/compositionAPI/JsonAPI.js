import { ref as e, toRef as t } from "vue";
import { cloneDeep as n } from "lodash-es";
//#region src/ui/AJson/compositionAPI/JsonAPI.js
function r(r, { changeModel: i = () => {} }) {
	let a = t(r, "disabled"), o = t(r, "modelUndefined"), s = t(r, "modelValue"), c = e(void 0), l = e(""), u = e(""), d = e(void 0), f = () => {
		c.value = n(s.value) || "";
	}, p = () => {
		a.value || i({ model: o.value });
	}, m = () => {
		try {
			s.value ? l.value = JSON.stringify(s.value, void 0, 2) : l.value = "", u.value = l.value, d.value = void 0;
		} catch {}
	}, h = (e) => {
		if (!a.value) {
			if (!u.value || u.value.length === 0) i({
				$event: e,
				model: o.value
			});
			else try {
				let t = JSON.parse(u.value);
				i({
					$event: e,
					model: t
				}), l.value = JSON.stringify(t, void 0, 2), d.value = null;
			} catch (e) {
				d.value = e.toString();
			}
		}
	};
	return {
		clearModel: p,
		formatJson: () => {
			try {
				u.value = JSON.stringify(JSON.parse(u.value), void 0, 2);
			} catch (e) {
				d.value = e.toString();
			}
		},
		initialValue: c,
		initInitialValue: f,
		jsonString: l,
		jsonStringInput: u,
		JSONtoString: m,
		onInput: (e) => {
			a.value || (u.value = e.target.value, h());
		},
		parseError: d,
		resetModel: () => {
			a.value || (i({ model: c.value }), setTimeout(() => {
				m();
			}));
		},
		stringToJSON: h
	};
}
//#endregion
export { r as default };
