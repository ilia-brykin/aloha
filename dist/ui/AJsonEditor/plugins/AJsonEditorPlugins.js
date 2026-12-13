import e from "../../../filters/filterDate.js";
import t from "../../ADateInput/ADateInput.js";
import n from "../../AColorPicker/AColorPicker.js";
import { h as r, markRaw as i } from "vue";
//#region src/ui/AJsonEditor/plugins/AJsonEditorPlugins.js
var a = /^(#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|(rgb|hsl)a?\([^()]*\))$/i, o = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, s = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/, c = /^https?:\/\/[^\s"<>]+$/i, l = /^(https?:\/\/[^\s"<>]+\.(png|jpe?g|gif|webp|avif|svg)(\?[^\s"<>]*)?|data:image\/(png|jpe?g|gif|webp|avif);base64,[a-z0-9+/=]+)$/i, u = (e) => typeof e == "string" && a.test(e.trim()), d = (e) => typeof e == "string" && o.test(e), f = (e) => typeof e == "string" && s.test(e), p = (e) => typeof e == "string" && c.test(e), m = (e) => typeof e == "string" && l.test(e), h = (e) => {
	let t = e.trim().toLowerCase();
	return t.startsWith("rgb") ? "rgb" : t.startsWith("hsl") ? "hsl" : "hex";
}, g = (e) => /^(rgba|hsla)/i.test(e) || /^#([0-9a-f]{4}|[0-9a-f]{8})$/i.test(e), _ = {
	name: "color",
	types: [{
		name: "color",
		label: "_A_JSON_EDITOR_TYPE_COLOR_",
		detect: u,
		view: i({
			name: "AJsonEditorColorView",
			props: ["value"],
			render() {
				return r("span", { class: "a_json_editor__value a_json_editor__plugin_color" }, [r("span", {
					class: "a_json_editor__plugin_color__swatch",
					style: { background: this.value },
					"aria-hidden": "true"
				}), this.value]);
			}
		}),
		editor: i({
			name: "AJsonEditorColorEditor",
			props: ["modelValue", "label"],
			emits: ["update:modelValue"],
			render() {
				return r(n, {
					modelValue: this.modelValue,
					label: this.label,
					colorFormats: h(this.modelValue || ""),
					showAlpha: g(this.modelValue || ""),
					"onUpdate:modelValue": (e) => this.$emit("update:modelValue", e)
				});
			}
		})
	}]
}, v = i({
	name: "AJsonEditorDateView",
	props: ["value"],
	render() {
		return r("time", {
			class: "a_json_editor__value a_json_editor__plugin_date",
			datetime: this.value,
			title: this.value
		}, e(this.value, { format: d(this.value) ? "date" : "datetime" }));
	}
}), y = i({
	name: "AJsonEditorDateEditor",
	props: ["modelValue", "label"],
	emits: ["update:modelValue"],
	render() {
		let e = d(this.modelValue);
		return r(t, {
			modelValue: this.modelValue,
			label: this.label,
			mode: e ? "date" : "datetime",
			utc: !e && /Z$/.test(this.modelValue || ""),
			withSeconds: !e && /T\d{2}:\d{2}:\d{2}/.test(this.modelValue || ""),
			"onUpdate:modelValue": (e) => {
				e && this.$emit("update:modelValue", e);
			}
		});
	}
}), b = {
	name: "date",
	types: [{
		name: "date",
		label: "_A_JSON_EDITOR_TYPE_DATE_",
		detect: d,
		view: v,
		editor: y
	}, {
		name: "datetime",
		label: "_A_JSON_EDITOR_TYPE_DATETIME_",
		detect: f,
		view: v,
		editor: y
	}]
}, x = ({ value: e }) => {
	globalThis.open?.(e, "_blank", "noopener,noreferrer");
}, S = (e, t, n) => r("a", {
	class: "a_json_editor__plugin_link",
	href: e,
	target: "_blank",
	rel: "noopener noreferrer",
	tabindex: "-1",
	onClick: (e) => e.stopPropagation()
}, [...n, r("span", { class: "a_sr_only" }, ` (${t("_A_JSON_EDITOR_NEW_WINDOW_")})`)]), C = i({
	name: "AJsonEditorUrlView",
	props: ["value", "translate"],
	render() {
		return r("span", { class: "a_json_editor__value a_json_editor__plugin_url" }, [S(this.value, this.translate, [this.value])]);
	}
}), w = i({
	name: "AJsonEditorImageView",
	props: ["value", "translate"],
	render() {
		let e = this.value.startsWith("data:");
		return r("span", { class: "a_json_editor__value a_json_editor__plugin_image" }, [r("img", {
			class: "a_json_editor__plugin_image__thumb",
			src: this.value,
			alt: "",
			loading: "lazy",
			referrerpolicy: "no-referrer"
		}), e ? r("span", { title: this.value }, `${this.value.slice(0, 32)}…`) : S(this.value, this.translate, [this.value])]);
	}
}), T = {
	id: "openUrl",
	label: "_A_JSON_EDITOR_ACTION_OPEN_LINK_",
	isAllowedReadonly: !0,
	when: ({ value: e }) => p(e),
	run: x
}, E = {
	name: "url",
	types: [{
		name: "url",
		label: "_A_JSON_EDITOR_TYPE_URL_",
		detect: p,
		view: C
	}],
	actions: [T]
}, D = {
	name: "image",
	types: [{
		name: "image",
		label: "_A_JSON_EDITOR_TYPE_IMAGE_",
		detect: m,
		view: w
	}],
	actions: [T]
}, O = {
	name: "switch",
	types: [{
		name: "boolean",
		label: "_A_JSON_EDITOR_TYPE_BOOLEAN_",
		detect: (e) => typeof e == "boolean",
		view: i({
			name: "AJsonEditorSwitchView",
			props: [
				"value",
				"readonly",
				"setValue"
			],
			render() {
				return r("span", { class: "a_json_editor__value a_json_editor__value_boolean a_json_editor__plugin_switch" }, [r("button", {
					type: "button",
					class: ["a_json_editor__plugin_switch__button", { a_json_editor__plugin_switch__button_on: this.value }],
					role: "switch",
					"aria-checked": `${this.value}`,
					"aria-hidden": "true",
					tabindex: "-1",
					disabled: this.readonly,
					onClick: (e) => {
						e.stopPropagation(), this.setValue?.(!this.value);
					}
				}, [r("span", { class: "a_json_editor__plugin_switch__thumb" })]), `${this.value}`]);
			}
		})
	}]
}, k = [
	_,
	b,
	D,
	E,
	O
];
//#endregion
export { _ as AJsonEditorColorPlugin, b as AJsonEditorDatePlugin, D as AJsonEditorImagePlugin, k as AJsonEditorPlugins, O as AJsonEditorSwitchPlugin, E as AJsonEditorUrlPlugin, u as isColorValue, f as isDateTimeValue, d as isDateValue, m as isImageValue, p as isUrlValue };
