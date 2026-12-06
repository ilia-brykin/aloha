import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import t from "../../../filters/filterFileSize.js";
import { computed as n, toRef as r } from "vue";
//#region src/ui/AInputFile/compositionAPI/HintAPI.js
function i(i, { htmlIdLocal: a }) {
	let o = r(i, "accept"), s = r(i, "acceptText"), c = r(i, "isHint"), l = r(i, "isMultiple"), u = r(i, "maxFiles"), d = r(i, "maxSize"), f = n(() => d.value > 0 ? t(d.value, {
		units: "",
		digits: 0
	}) : ""), p = n(() => {
		if (!c.value) return [];
		let t = [], n = s.value ? e({ placeholder: s.value }) : (o.value || "").split(",").map((e) => e.trim()).filter(Boolean).join(", ");
		return n && t.push(e({
			placeholder: "_A_INPUT_FILE_HINT_ACCEPT_{{accept}}_",
			extra: { accept: n }
		})), f.value && t.push(e({
			placeholder: "_A_INPUT_FILE_HINT_MAX_SIZE_{{size}}_",
			extra: { size: f.value }
		})), l.value && u.value > 0 && t.push(e({
			placeholder: "_A_INPUT_FILE_HINT_MAX_FILES_{{count}}_",
			extra: { count: u.value }
		})), t;
	});
	return {
		hintId: n(() => `${a.value}_hint`),
		hintParts: p,
		maxSizeText: f
	};
}
//#endregion
export { i as default };
