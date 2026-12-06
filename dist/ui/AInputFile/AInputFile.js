import e from "../../AIcon/AIcon.js";
import { getTranslatedText as t } from "../../ATranslation/compositionAPI/UtilsAPI.js";
import n from "../../ATranslation/ATranslation.js";
import r from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import i from "../../AButton/AButton.js";
import a from "../../filters/filterFileSize.js";
import o from "../AErrorsText/AErrorsText.js";
import s from "../AFormHelpText/AFormHelpText.js";
import c from "../AFormLabelDescription/AFormLabelDescription.js";
import l from "../ALabel/ALabel.js";
import u from "../AFormReadonly/AFormReadonly.js";
import d from "../compositionApi/UiAPI.js";
import f from "../compositionApi/UiStyleHideAPI.js";
import p from "../mixins/UiMixinProps.js";
import m from "../../AProgress/AProgress.js";
import h from "./compositionAPI/DropAPI.js";
import g from "./compositionAPI/FilesAPI.js";
import _ from "./compositionAPI/HintAPI.js";
import v from "./compositionAPI/ModelAPI.js";
import y from "./compositionAPI/PreviewAPI.js";
import { CheckCircle as b, Close as x, ExclamationCircle as S, FileEarmark as C, Upload as w } from "./utils/icons.js";
import { computed as T, h as E, nextTick as D, ref as O, toRef as k } from "vue";
import { isNil as A } from "lodash-es";
//#region src/ui/AInputFile/AInputFile.js
var j = {
	name: "AInputFile",
	inheritAttrs: !1,
	mixins: [p],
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
		let { attributesToExcludeFromRender: n } = r(e), { componentStyleHide: i } = f(e), a = O(void 0), o = O(void 0), s = () => {
			a.value?.focus();
		}, { ariaDescribedbyLocal: c, changeModel: l, clearModel: u, errorsId: p, helpTextId: m, htmlIdLocal: b, isErrors: x, labelDescriptionId: S, onBlur: C, onFocus: w } = d(e, t, { setFocus: s }), { isModel: E, modelValueListLocal: A } = v(e), { hintId: j, hintParts: M, maxSizeText: N } = _(e, { htmlIdLocal: b }), { getPreviewUrl: P, releasePreviewUrl: F } = y(e), { addFiles: I, closeRejected: L, liveMessage: R, onInput: z, rejectedFiles: B, removeFile: V } = g(e, {
			changeModel: l,
			clearModel: u,
			emit: t.emit,
			maxSizeText: N,
			modelValueListLocal: A,
			releasePreviewUrl: F
		}), { isDragOver: H, onDragenter: U, onDragleave: W, onDragover: G, onDrop: K } = h(e, { addFiles: I }), q = k(e, "isMultiple"), J = k(e, "text"), Y = T(() => J.value ? J.value : q.value ? "_A_INPUT_FILE_SELECT_FILES_" : "_A_INPUT_FILE_SELECT_FILE_"), X = k(e, "label"), Z = T(() => `${b.value}_button_text`), Q = T(() => X.value ? `${b.value}_label ${Z.value}` : Z.value), $ = k(e, "dropText"), ee = T(() => $.value ? $.value : q.value ? "_A_INPUT_FILE_DROP_TEXT_" : "_A_INPUT_FILE_DROP_TEXT_FILE_");
		return {
			addFiles: I,
			ariaDescribedbyInput: T(() => {
				let e = [];
				return M.value.length && e.push(j.value), c.value && e.push(c.value), e.join(" ") || void 0;
			}),
			ariaLabelledbyInput: Q,
			buttonTextId: Z,
			attributesToExcludeFromRender: n,
			closeRejected: L,
			componentStyleHide: i,
			dropTextLocal: ee,
			errorsId: p,
			getPreviewUrl: P,
			helpTextId: m,
			hintId: j,
			hintParts: M,
			htmlIdLocal: b,
			inputRef: a,
			isDragOver: H,
			isErrors: x,
			isModel: E,
			labelDescriptionId: S,
			listRef: o,
			liveMessage: R,
			modelValueListLocal: A,
			onBlur: C,
			onDragenter: U,
			onDragleave: W,
			onDragover: G,
			onDrop: K,
			onFocus: w,
			onInput: z,
			onRemove: async ({ index: e }) => {
				V({ index: e }), await D();
				let t = o.value?.querySelectorAll(".a_input_file__remove") || [], n = t[Math.min(e, t.length - 1)];
				n ? n.focus() : s();
			},
			rejectedFiles: B,
			textLocal: Y
		};
	},
	methods: {
		renderFileName({ model: e, tag: t = "span" }) {
			return e.url ? E("a", {
				class: "a_input_file__name",
				href: e.url,
				target: "_blank",
				rel: "noopener",
				download: e.download ? e.name : void 0
			}, e.name) : E(t, { class: "a_input_file__name" }, e.name);
		},
		renderFileStatus(r) {
			return r.status === "error" || r.errorText ? E("span", { class: "a_input_file__status a_input_file__status_error" }, [E(e, {
				icon: S,
				class: "a_input_file__status_icon"
			}), E(n, {
				tag: "span",
				text: r.errorText || "_A_INPUT_FILE_UPLOAD_ERROR_",
				alwaysTranslate: this.alwaysTranslate
			})]) : r.status === "success" ? E("span", { class: "a_input_file__status a_input_file__status_success" }, [E(e, {
				icon: b,
				class: "a_input_file__status_icon"
			}), E(n, {
				tag: "span",
				text: "_A_INPUT_FILE_UPLOADED_",
				alwaysTranslate: this.alwaysTranslate
			})]) : r.status === "uploading" || !A(r.progress) ? E(m, {
				class: "a_input_file__progress",
				value: r.progress || 0,
				indeterminate: A(r.progress),
				showValue: !1,
				"aria-label": t({
					placeholder: "_A_INPUT_FILE_UPLOADING_{{name}}_",
					extra: { name: r.name }
				})
			}) : null;
		},
		renderFileList({ isReadonly: t } = {}) {
			return E("ul", {
				ref: t ? void 0 : "listRef",
				class: "a_input_file__list"
			}, this.modelValueListLocal.map((n, r) => {
				let o = this.getPreviewUrl(n), s = this.isFileSize && !A(n.size);
				return E("li", {
					key: `${n.name}_${r}`,
					class: ["a_input_file__item", { a_input_file__item_error: n.status === "error" || !!n.errorText }]
				}, [
					o ? E("img", {
						class: "a_input_file__preview",
						src: o,
						alt: ""
					}) : E(e, {
						icon: C,
						class: "a_input_file__file_icon"
					}),
					E("span", { class: "a_input_file__info" }, [
						this.renderFileName({ model: n }),
						s && E("span", { class: "a_input_file__size" }, a(n.size, {
							units: "",
							digits: n.size < 1024 ? 0 : 1
						})),
						!t && this.renderFileStatus(n)
					]),
					!t && this.isRemovable && !this.disabled && E(i, {
						class: "a_btn a_btn_transparent_secondary a_btn_small a_input_file__remove",
						iconLeft: x,
						textScreenReader: "_A_INPUT_FILE_REMOVE_{{name}}_",
						extra: { name: n.name },
						onClick: () => this.onRemove({ index: r })
					})
				]);
			}));
		},
		renderHint() {
			return this.hintParts.length ? E("span", {
				id: this.hintId,
				class: "a_input_file__hint"
			}, this.hintParts.join(" · ")) : null;
		},
		renderInput() {
			return E("label", { class: [
				"a_input_file__button",
				this.isDropzone ? "a_input_file__button_link" : "a_btn a_btn_secondary",
				this.labelClass,
				{ disabled: this.disabled }
			] }, [
				E("input", {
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
				!this.isDropzone && E(e, {
					icon: w,
					class: "a_input_file__button_icon"
				}),
				E(n, {
					id: this.buttonTextId,
					tag: "span",
					text: this.textLocal,
					extra: this.extra,
					alwaysTranslate: this.alwaysTranslate
				})
			]);
		},
		renderDropzone() {
			return E("div", {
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
				E(e, {
					icon: w,
					class: "a_input_file__dropzone_icon"
				}),
				E("span", { class: "a_input_file__dropzone_text" }, [
					E(n, {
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
			return E("div", { class: "a_input_file__live" }, [E("span", {
				class: "a_sr_only",
				"aria-live": "polite"
			}, this.liveMessage), this.rejectedFiles.length > 0 && E("div", { class: "a_input_file__rejected" }, [E("div", { class: "a_input_file__rejected_header" }, [
				E(e, {
					icon: S,
					class: "a_input_file__status_icon"
				}),
				E(n, {
					tag: "strong",
					text: "_A_INPUT_FILE_REJECTED_HEADER_",
					alwaysTranslate: this.alwaysTranslate
				}),
				E(i, {
					class: "a_btn a_btn_transparent_secondary a_btn_small a_input_file__rejected_close",
					iconLeft: x,
					textScreenReader: "_A_INPUT_FILE_REJECTED_CLOSE_",
					onClick: this.closeRejected
				})
			]), E("ul", { class: "a_input_file__rejected_list" }, this.rejectedFiles.map((e, t) => E("li", { key: `${e.name}_${t}` }, [
				E("span", { class: "a_input_file__name" }, e.name),
				": ",
				e.text
			])))])]);
		}
	},
	render() {
		return this.isRender ? this.readonly ? E(u, {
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
		}, this.isModel ? () => this.renderFileList({ isReadonly: !0 }) : void 0) : E("div", {
			...this.$attrs,
			class: [
				"a_input_file",
				this.$attrs.class,
				{ a_input_file_disabled: this.disabled }
			],
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [E("div", { class: "a_form_element__parent" }, [
			this.label && E(l, {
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
			E(c, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra
			}),
			this.isDropzone ? this.renderDropzone() : E("div", { class: "a_input_file__control" }, [this.renderInput(), this.renderHint()]),
			this.renderRejected(),
			this.isModel && this.renderFileList(),
			E(s, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && E(o, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]) : null;
	}
};
//#endregion
export { j as default };
