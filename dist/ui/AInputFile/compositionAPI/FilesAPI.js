import { getModelFromFile as e, isFileAccepted as t } from "../utils/utils.js";
import { getTranslatedText as n } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { ref as r, toRef as i } from "vue";
// src/ui/AInputFile/compositionAPI/FilesAPI.js
function a(a, { changeModel: o, clearModel: s, emit: c, maxSizeText: l, modelValueListLocal: u, releasePreviewUrl: d }) {
	let f = i(a, "accept"), p = i(a, "disabled"), m = i(a, "isAppend"), h = i(a, "isMultiple"), g = i(a, "maxFiles"), _ = i(a, "maxSize"), v = r([]), y = r(""), b = ({ file: e, count: r }) => {
		if (!t({
			file: e,
			accept: f.value
		})) return {
			reason: "type",
			text: n({ placeholder: "_A_INPUT_FILE_ERROR_TYPE_" })
		};
		if (_.value > 0 && e.size > _.value) return {
			reason: "size",
			text: n({
				placeholder: "_A_INPUT_FILE_ERROR_SIZE_{{size}}_",
				extra: { size: l.value }
			})
		};
		let i = h.value ? g.value : 1;
		if (i > 0 && r >= i) return {
			reason: "count",
			text: n({
				placeholder: "_A_INPUT_FILE_ERROR_MAX_FILES_{{count}}_",
				extra: { count: i }
			})
		};
	}, x = (t) => {
		if (p.value || !t?.length) return;
		let r = h.value && m.value, i = r ? [...u.value] : [], a = [], s = [];
		t.forEach((t) => {
			let n = b({
				file: t,
				count: i.length + a.length
			});
			n ? s.push({
				name: t.name,
				file: t,
				...n
			}) : a.push(e(t));
		}), v.value = s, s.length && c("reject", { files: s });
		let l = [];
		if (a.length) {
			r || u.value.forEach(d);
			let e = [...i, ...a];
			o({ model: h.value ? e : e[0] }), l.push(n({
				placeholder: "_A_INPUT_FILE_ADDED_{{count}}_",
				extra: { count: a.length }
			}));
		}
		s.length && l.push(n({
			placeholder: "_A_INPUT_FILE_REJECTED_{{count}}_",
			extra: { count: s.length }
		})), y.value = l.join(" ");
	};
	return {
		addFiles: x,
		closeRejected: () => {
			v.value = [];
		},
		liveMessage: y,
		onInput: (e) => {
			let t = e.target.files;
			t?.length && x(Array.from(t)), e.target.value = "";
		},
		rejectedFiles: v,
		removeFile: ({ index: e }) => {
			if (p.value) return;
			let t = [...u.value], [r] = t.splice(e, 1);
			d(r), h.value ? o({ model: t }) : s(), c("remove", {
				model: r,
				index: e
			}), y.value = n({
				placeholder: "_A_INPUT_FILE_REMOVED_{{name}}_",
				extra: { name: r?.name }
			});
		}
	};
}
export { a as default };
