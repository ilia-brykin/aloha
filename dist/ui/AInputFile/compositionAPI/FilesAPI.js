import { getTranslatedText as e } from "../../../ATranslation/compositionAPI/UtilsAPI.js";
import { getModelFromFile as t, isFileAccepted as n } from "../utils/utils.js";
import { ref as r, toRef as i } from "vue";
//#region src/ui/AInputFile/compositionAPI/FilesAPI.js
function a(a, { changeModel: o, clearModel: s, emit: c, maxSizeText: l, modelValueListLocal: u, releasePreviewUrl: d }) {
	let f = i(a, "accept"), p = i(a, "disabled"), m = i(a, "isAppend"), h = i(a, "isMultiple"), g = i(a, "maxFiles"), _ = i(a, "maxSize"), v = r([]), y = r(""), b = ({ file: t, count: r }) => {
		if (!n({
			file: t,
			accept: f.value
		})) return {
			reason: "type",
			text: e({ placeholder: "_A_INPUT_FILE_ERROR_TYPE_" })
		};
		if (_.value > 0 && t.size > _.value) return {
			reason: "size",
			text: e({
				placeholder: "_A_INPUT_FILE_ERROR_SIZE_{{size}}_",
				extra: { size: l.value }
			})
		};
		let i = h.value ? g.value : 1;
		if (i > 0 && r >= i) return {
			reason: "count",
			text: e({
				placeholder: "_A_INPUT_FILE_ERROR_MAX_FILES_{{count}}_",
				extra: { count: i }
			})
		};
	}, x = (n) => {
		if (p.value || !n?.length) return;
		let r = h.value && m.value, i = r ? [...u.value] : [], a = [], s = [];
		n.forEach((e) => {
			let n = b({
				file: e,
				count: i.length + a.length
			});
			n ? s.push({
				name: e.name,
				file: e,
				...n
			}) : a.push(t(e));
		}), v.value = s, s.length && c("reject", { files: s });
		let l = [];
		if (a.length) {
			r || u.value.forEach(d);
			let t = [...i, ...a];
			o({ model: h.value ? t : t[0] }), l.push(e({
				placeholder: "_A_INPUT_FILE_ADDED_{{count}}_",
				extra: { count: a.length }
			}));
		}
		s.length && l.push(e({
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
		removeFile: ({ index: t }) => {
			if (p.value) return;
			let n = [...u.value], [r] = n.splice(t, 1);
			d(r), h.value ? o({ model: n }) : s(), c("remove", {
				model: r,
				index: t
			}), y.value = e({
				placeholder: "_A_INPUT_FILE_REMOVED_{{name}}_",
				extra: { name: r?.name }
			});
		}
	};
}
//#endregion
export { a as default };
