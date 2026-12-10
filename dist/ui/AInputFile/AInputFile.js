import e from "../../AButton/AButton.js";
import t from "../AErrorsText/AErrorsText.js";
import n from "../AFormHelpText/AFormHelpText.js";
import r from "../AFormLabelDescription/AFormLabelDescription.js";
import i from "../AFormReadonly/AFormReadonly.js";
import a from "../../AIcon/AIcon.js";
import o from "../ALabel/ALabel.js";
import s from "../../AProgress/AProgress.js";
import c from "../../ATranslation/ATranslation.js";
import l from "./compositionAPI/DropAPI.js";
import u from "./compositionAPI/FilesAPI.js";
import d from "./compositionAPI/HintAPI.js";
import f from "./compositionAPI/ModelAPI.js";
import p from "./compositionAPI/PreviewAPI.js";
import m from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import h from "../compositionApi/UiAPI.js";
import g from "../compositionApi/UiStyleHideAPI.js";
import { getTranslatedText as _ } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import v from "../mixins/UiMixinProps.js";
import y from "../../filters/filterFileSize.js";
import { CheckCircle as b, ExclamationCircle as x, FileEarmark as S, Upload as C } from "./utils/icons.js";
import { computed as w, h as T, nextTick as E, ref as D, toRef as O } from "vue";
import { isNil as k } from "lodash-es";
// src/ui/AInputFile/AInputFile.js
var A = {
	name: "AInputFile",
	inheritAttrs: !1,
	mixins: [v],
	props: {
		accept: {
			type: String,
			required: !1,
			default: ""
		},
		acceptText: {
			type: String,
			required: !1,
			default: void 0
		},
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		dropText: {
			type: String,
			required: !1,
			default: void 0
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		isAppend: {
			type: Boolean,
			required: !1
		},
		isDropzone: {
			type: Boolean,
			required: !1
		},
		isFileSize: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isHint: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isMultiple: {
			type: Boolean,
			required: !1
		},
		isPreview: {
			type: Boolean,
			required: !1
		},
		isRemovable: {
			type: Boolean,
			required: !1,
			default: !0
		},
		labelScreenReader: {
			type: String,
			required: !1,
			default: void 0
		},
		maxFiles: {
			type: Number,
			required: !1,
			default: void 0
		},
		maxSize: {
			type: Number,
			required: !1,
			default: void 0
		},
		modelUndefined: {
			required: !1,
			default: ""
		},
		modelValue: {
			type: [
				String,
				Number,
				Object,
				Array
			],
			required: !1
		},
		readonly: {
			type: Boolean,
			required: !1
		},
		readonlyDefault: {
			type: String,
			required: !1,
			default: ""
		},
		readonlyValueParentClass: {
			type: [
				String,
				Object,
				Array
			],
			required: !1,
			default: void 0
		},
		text: {
			type: String,
			required: !1,
			default: void 0
		},
		type: {
			type: String,
			required: !1,
			default: "input"
		}
	},
	emits: [
		"blur",
		"focus",
		"reject",
		"remove",
		"update:modelValue"
	],
	setup(e, t) {
		let { attributesToExcludeFromRender: n } = m(e), { componentStyleHide: r } = g(e), i = D(void 0), a = D(void 0), o = () => {
			i.value?.focus();
		}, { ariaDescribedbyLocal: s, changeModel: c, clearModel: _, errorsId: v, helpTextId: y, htmlIdLocal: b, isErrors: x, labelDescriptionId: S, onBlur: C, onFocus: T } = h(e, t, { setFocus: o }), { isModel: k, modelValueListLocal: A } = f(e), { hintId: j, hintParts: M, maxSizeText: N } = d(e, { htmlIdLocal: b }), { getPreviewUrl: P, releasePreviewUrl: F } = p(e), { addFiles: I, closeRejected: L, liveMessage: R, onInput: z, rejectedFiles: B, removeFile: V } = u(e, {
			changeModel: c,
			clearModel: _,
			emit: t.emit,
			maxSizeText: N,
			modelValueListLocal: A,
			releasePreviewUrl: F
		}), { isDragOver: H, onDragenter: U, onDragleave: W, onDragover: G, onDrop: K } = l(e, { addFiles: I }), q = O(e, "isMultiple"), J = O(e, "text"), Y = w(() => J.value ? J.value : q.value ? "_A_INPUT_FILE_SELECT_FILES_" : "_A_INPUT_FILE_SELECT_FILE_"), X = O(e, "label"), Z = w(() => `${b.value}_button_text`), Q = w(() => X.value ? `${b.value}_label ${Z.value}` : Z.value), $ = O(e, "dropText"), ee = w(() => $.value ? $.value : q.value ? "_A_INPUT_FILE_DROP_TEXT_" : "_A_INPUT_FILE_DROP_TEXT_FILE_");
		return {
			addFiles: I,
			ariaDescribedbyInput: w(() => {
				let e = [];
				return M.value.length && e.push(j.value), s.value && e.push(s.value), e.join(" ") || void 0;
			}),
			ariaLabelledbyInput: Q,
			buttonTextId: Z,
			attributesToExcludeFromRender: n,
			closeRejected: L,
			componentStyleHide: r,
			dropTextLocal: ee,
			errorsId: v,
			getPreviewUrl: P,
			helpTextId: y,
			hintId: j,
			hintParts: M,
			htmlIdLocal: b,
			inputRef: i,
			isDragOver: H,
			isErrors: x,
			isModel: k,
			labelDescriptionId: S,
			listRef: a,
			liveMessage: R,
			modelValueListLocal: A,
			onBlur: C,
			onDragenter: U,
			onDragleave: W,
			onDragover: G,
			onDrop: K,
			onFocus: T,
			onInput: z,
			onRemove: async ({ index: e }) => {
				V({ index: e }), await E();
				let t = a.value?.querySelectorAll(".a_input_file__remove") || [], n = t[Math.min(e, t.length - 1)];
				n ? n.focus() : o();
			},
			rejectedFiles: B,
			textLocal: Y
		};
	},
	methods: {
		renderFileName({ model: e, tag: t = "span" }) {
			return e.url ? T("a", {
				class: "a_input_file__name",
				href: e.url,
				target: "_blank",
				rel: "noopener",
				download: e.download ? e.name : void 0
			}, e.name) : T(t, { class: "a_input_file__name" }, e.name);
		},
		renderFileStatus(e) {
			return e.status === "error" || e.errorText ? T("span", { class: "a_input_file__status a_input_file__status_error" }, [T(a, {
				icon: x,
				class: "a_input_file__status_icon"
			}), T(c, {
				tag: "span",
				text: e.errorText || "_A_INPUT_FILE_UPLOAD_ERROR_",
				alwaysTranslate: this.alwaysTranslate
			})]) : e.status === "success" ? T("span", { class: "a_input_file__status a_input_file__status_success" }, [T(a, {
				icon: b,
				class: "a_input_file__status_icon"
			}), T(c, {
				tag: "span",
				text: "_A_INPUT_FILE_UPLOADED_",
				alwaysTranslate: this.alwaysTranslate
			})]) : e.status === "uploading" || !k(e.progress) ? T(s, {
				class: "a_input_file__progress",
				value: e.progress || 0,
				indeterminate: k(e.progress),
				showValue: !1,
				"aria-label": _({
					placeholder: "_A_INPUT_FILE_UPLOADING_{{name}}_",
					extra: { name: e.name }
				})
			}) : null;
		},
		renderFileList({ isReadonly: t } = {}) {
			return T("ul", {
				ref: t ? void 0 : "listRef",
				class: "a_input_file__list"
			}, this.modelValueListLocal.map((n, r) => {
				let i = this.getPreviewUrl(n), o = this.isFileSize && !k(n.size);
				return T("li", {
					key: `${n.name}_${r}`,
					class: ["a_input_file__item", { a_input_file__item_error: n.status === "error" || !!n.errorText }]
				}, [
					i ? T("img", {
						class: "a_input_file__preview",
						src: i,
						alt: ""
					}) : T(a, {
						icon: S,
						class: "a_input_file__file_icon"
					}),
					T("span", { class: "a_input_file__info" }, [
						this.renderFileName({ model: n }),
						o && T("span", { class: "a_input_file__size" }, y(n.size, {
							units: "",
							digits: n.size < 1024 ? 0 : 1
						})),
						!t && this.renderFileStatus(n)
					]),
					!t && this.isRemovable && !this.disabled && T(e, {
						class: "a_btn a_btn_transparent_secondary a_btn_small a_input_file__remove",
						iconLeft: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n  <path d=\"M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z\"/>\n</svg>",
						textScreenReader: "_A_INPUT_FILE_REMOVE_{{name}}_",
						extra: { name: n.name },
						onClick: () => this.onRemove({ index: r })
					})
				]);
			}));
		},
		renderHint() {
			return this.hintParts.length ? T("span", {
				id: this.hintId,
				class: "a_input_file__hint"
			}, this.hintParts.join(" · ")) : null;
		},
		renderInput() {
			return T("label", { class: [
				"a_input_file__button",
				this.isDropzone ? "a_input_file__button_link" : "a_btn a_btn_secondary",
				this.labelClass,
				{ disabled: this.disabled }
			] }, [
				T("input", {
					ref: "inputRef",
					id: this.htmlIdLocal,
					type: "file",
					multiple: this.isMultiple,
					accept: this.accept || void 0,
					class: [
						"a_input_file__input",
						this.inputClass,
						{ a_form_control_invalid: this.isErrors }
					],
					disabled: this.disabled,
					"aria-required": this.required ? "true" : void 0,
					"aria-invalid": this.isErrors ? "true" : void 0,
					"aria-labelledby": this.ariaLabelledbyInput,
					"aria-describedby": this.ariaDescribedbyInput,
					...this.inputAttributes,
					onChange: this.onInput,
					onFocus: this.onFocus,
					onBlur: this.onBlur
				}),
				!this.isDropzone && T(a, {
					icon: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n  <path d=\"M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5\"/>\n  <path d=\"M7.646 1.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 2.707V11.5a.5.5 0 0 1-1 0V2.707L5.354 4.854a.5.5 0 1 1-.708-.708z\"/>\n</svg>",
					class: "a_input_file__button_icon"
				}),
				T(c, {
					id: this.buttonTextId,
					tag: "span",
					text: this.textLocal,
					extra: this.extra,
					alwaysTranslate: this.alwaysTranslate
				})
			]);
		},
		renderDropzone() {
			return T("div", {
				class: ["a_input_file__dropzone", {
					a_input_file__dropzone_active: this.isDragOver,
					a_input_file__dropzone_disabled: this.disabled,
					a_input_file__dropzone_invalid: this.isErrors
				}],
				onDragenter: this.onDragenter,
				onDragover: this.onDragover,
				onDragleave: this.onDragleave,
				onDrop: this.onDrop
			}, [
				T(a, {
					icon: C,
					class: "a_input_file__dropzone_icon"
				}),
				T("span", { class: "a_input_file__dropzone_text" }, [
					T(c, {
						tag: "span",
						text: this.dropTextLocal,
						extra: this.extra,
						alwaysTranslate: this.alwaysTranslate
					}),
					" ",
					this.renderInput()
				]),
				this.renderHint()
			]);
		},
		renderRejected() {
			return T("div", { class: "a_input_file__live" }, [T("span", {
				class: "a_sr_only",
				"aria-live": "polite"
			}, this.liveMessage), this.rejectedFiles.length > 0 && T("div", { class: "a_input_file__rejected" }, [T("div", { class: "a_input_file__rejected_header" }, [
				T(a, {
					icon: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n  <path d=\"M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4m.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2\"/>\n</svg>",
					class: "a_input_file__status_icon"
				}),
				T(c, {
					tag: "strong",
					text: "_A_INPUT_FILE_REJECTED_HEADER_",
					alwaysTranslate: this.alwaysTranslate
				}),
				T(e, {
					class: "a_btn a_btn_transparent_secondary a_btn_small a_input_file__rejected_close",
					iconLeft: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n  <path d=\"M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z\"/>\n</svg>",
					textScreenReader: "_A_INPUT_FILE_REJECTED_CLOSE_",
					onClick: this.closeRejected
				})
			]), T("ul", { class: "a_input_file__rejected_list" }, this.rejectedFiles.map((e, t) => T("li", { key: `${e.name}_${t}` }, [
				T("span", { class: "a_input_file__name" }, e.name),
				": ",
				e.text
			])))])]);
		}
	},
	render() {
		return this.isRender ? this.readonly ? T(i, {
			...this.$attrs,
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			excludeRenderAttributes: this.excludeRenderAttributes,
			extra: this.extra,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			label: this.label,
			labelClass: this.labelClass,
			labelScreenReader: this.labelScreenReader,
			readonlyDefault: this.readonlyDefault,
			style: this.componentStyleHide,
			type: this.type,
			valueParentClass: this.readonlyValueParentClass
		}, this.isModel ? () => this.renderFileList({ isReadonly: !0 }) : void 0) : T("div", {
			...this.$attrs,
			class: [
				"a_input_file",
				this.$attrs.class,
				{ a_input_file_disabled: this.disabled }
			],
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [T("div", { class: "a_form_element__parent" }, [
			this.label && T(o, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required,
				hideFor: !0,
				type: this.type,
				isError: this.isErrors
			}),
			T(r, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra
			}),
			this.isDropzone ? this.renderDropzone() : T("div", { class: "a_input_file__control" }, [this.renderInput(), this.renderHint()]),
			this.renderRejected(),
			this.isModel && this.renderFileList(),
			T(n, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && T(t, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
export { A as default };
