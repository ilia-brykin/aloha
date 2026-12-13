import { updateI18nForLanguage as e } from "../../../ATranslation/compositionAPI/ATranslationAPI.js";
import { getWholeVariable as t } from "../utils/variables.js";
import { getJsonType as n } from "../utils/types.js";
import { computed as r, toRef as i } from "vue";
import { forEach as a, isFunction as o } from "lodash-es";
//#region src/ui/AJsonEditor/compositionAPI/PluginsAPI.js
var s = { plugins: [] }, c = /* @__PURE__ */ new WeakSet();
function l(t) {
	t?.i18n && !c.has(t) && (c.add(t), a(t.i18n, (t, n) => {
		e({
			language: n,
			i18n: t
		});
	}));
}
var u = { install: (e, { plugins: t = [] } = {}) => {
	s.plugins = t, t.forEach(l);
} }, d = {
	array: "_A_JSON_EDITOR_TYPE_ARRAY_",
	boolean: "_A_JSON_EDITOR_TYPE_BOOLEAN_",
	null: "_A_JSON_EDITOR_TYPE_NULL_",
	number: "_A_JSON_EDITOR_TYPE_NUMBER_",
	object: "_A_JSON_EDITOR_TYPE_OBJECT_",
	string: "_A_JSON_EDITOR_TYPE_STRING_",
	variable: "_A_JSON_EDITOR_TYPE_VARIABLE_"
};
function f(e, { variablePattern: a = r(() => void 0) }) {
	let c = i(e, "plugins"), u = r(() => {
		let e = [...s.plugins, ...c.value || []];
		return e.forEach(l), e;
	}), f = r(() => u.value.flatMap((e) => e.types || [])), p = r(() => u.value.flatMap((e) => e.actions || [])), m = r(() => u.value.flatMap((e) => e.toolbar || [])), h = (t) => {
		let n = u.value.map((e) => e.hooks?.[t]).filter(o);
		return o(e[t]) && n.push(e[t]), n;
	};
	return {
		getHooks: h,
		pluginActions: p,
		pluginsAll: u,
		pluginToolbar: m,
		pluginTypes: f,
		resolveType: ({ value: e, pointer: r, tokens: i }) => {
			let s = n(e), c;
			for (let t of h("getValueType")) if (c = t({
				value: e,
				pointer: r,
				tokens: i
			}), c) break;
			let l = c ? f.value.find((e) => e.name === c) : f.value.find((t) => o(t.detect) && t.detect(e, {
				pointer: r,
				tokens: i
			}));
			if (l) return {
				name: l.name,
				jsonType: s,
				label: l.label || l.name,
				pluginType: l
			};
			!c && s === "string" && t(e, a.value) && (c = "variable");
			let u = c || s;
			return {
				name: u,
				jsonType: s,
				label: d[u] || u
			};
		}
	};
}
//#endregion
export { u as AJsonEditorPlugin, s as AJsonEditorPluginOptions, d as BUILT_IN_TYPE_LABELS, f as default, l as registerPluginI18n };
