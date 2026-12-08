import e from "../../AIcon/AIcon.js";
import t from "../../ATranslation/compositionAPI/PlaceholderAPI.js";
import { AKeyId as n, AKeyLabel as r } from "../../const/AKeys.js";
import { getPropDefault as i } from "../../plugins/AComponentsPlugin.js";
import a from "../../ASpinner/ASpinner.js";
import { getFloatingProps as o } from "../../compositionAPI/AFloatingAPI.js";
import s from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import c from "../../AIcon/Icons/Close.js";
import l from "../AErrorsText/AErrorsText.js";
import u from "../AFormHelpText/AFormHelpText.js";
import d from "../AFormLabelDescription/AFormLabelDescription.js";
import f from "../ALabel/ALabel.js";
import p from "../AFormReadonly/AFormReadonly.js";
import m from "../AFormElementBtnClear/AFormElementBtnClear.js";
import h from "../compositionApi/UiAPI.js";
import g from "../compositionApi/UiDisabledAPI.js";
import _ from "../compositionApi/UiStyleHideAPI.js";
import v from "../../compositionAPI/AHttpAPI.js";
import ee from "../compositionApi/UiUrlAPI.js";
import { foldText as y } from "../ACombobox/utils/text.js";
import b, { TEXTS_SUGGESTIONS_DEFAULT as x } from "../ACombobox/compositionAPI/ComboboxAPI.js";
import { renderListboxPopup as S, renderListboxStatus as C } from "../ACombobox/utils/render.js";
import w from "./compositionAPI/TagsAPI.js";
import { computed as T, h as E, ref as D, shallowRef as O, watch as te } from "vue";
import { get as k, isFunction as A, uniqueId as j } from "lodash-es";
//#region src/ui/AInputTags/AInputTags.js
var M = {
	addAll: "_A_INPUT_TAGS_ADD_ALL_",
	added: "_A_INPUT_TAGS_ADDED_",
	counter: "_A_INPUT_TAGS_COUNTER_",
	duplicate: "_A_INPUT_TAGS_DUPLICATE_",
	editing: "_A_INPUT_TAGS_EDITING_",
	hint: "_A_INPUT_TAGS_HINT_",
	hintAddAll: "_A_INPUT_TAGS_HINT_ADD_ALL_",
	hintSortable: "_A_INPUT_TAGS_HINT_SORTABLE_",
	invalid: "_A_INPUT_TAGS_INVALID_",
	max: "_A_INPUT_TAGS_MAX_",
	maxlength: "_A_INPUT_TAGS_MAXLENGTH_",
	moved: "_A_INPUT_TAGS_MOVED_",
	onlyFromList: "_A_INPUT_TAGS_ONLY_FROM_LIST_",
	remove: "_A_INPUT_TAGS_REMOVE_",
	removeAll: "_A_INPUT_TAGS_REMOVE_ALL_",
	removed: "_A_INPUT_TAGS_REMOVED_",
	removedAll: "_A_INPUT_TAGS_REMOVED_ALL_",
	showLess: "_A_INPUT_TAGS_SHOW_LESS_",
	showMore: "_A_INPUT_TAGS_SHOW_MORE_",
	...x
}, N = (e, t, n) => ({
	type: e,
	required: !1,
	default: () => i({
		componentName: "AInputTags",
		propName: t,
		defaultValue: n
	})
}), P = {
	name: "AInputTags",
	inheritAttrs: !1,
	props: {
		addOnBlur: N(Boolean, "addOnBlur", !0),
		allowDuplicates: {
			type: Boolean,
			required: !1
		},
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		change: {
			type: Function,
			required: !1,
			default: () => {}
		},
		data: {
			type: Array,
			required: !1,
			default: () => []
		},
		dependencies: {
			type: [Array, Object],
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		errors: {
			type: [String, Array],
			required: !1,
			default: void 0
		},
		errorIcon: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		errorsClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		excludeRenderAttributes: {
			type: Array,
			required: !1,
			default: () => []
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		filterCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		filterMode: {
			type: String,
			required: !1,
			default: () => i({
				componentName: "AInputTags",
				propName: "filterMode",
				defaultValue: "contains"
			}),
			validator: (e) => ["contains", "startsWith"].indexOf(e) !== -1
		},
		hideHelpTextWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		helpText: {
			type: String,
			required: !1,
			default: void 0
		},
		htmlId: {
			type: String,
			required: !1,
			default: void 0
		},
		id: {
			type: [String, Number],
			required: !1,
			default: () => j("a_input_tags_")
		},
		idPrefix: {
			type: String,
			required: !1,
			default: void 0
		},
		iconAppend: {
			type: String,
			required: !1,
			default: void 0
		},
		iconPrepend: {
			type: String,
			required: !1,
			default: void 0
		},
		ignoreDiacritics: N(Boolean, "ignoreDiacritics", !0),
		inBody: N(Boolean, "inBody", !0),
		...o({
			componentName: "AInputTags",
			floatingOffset: 4,
			floatingShift: {
				use: !0,
				padding: 8
			}
		}),
		inlineAutocomplete: N(Boolean, "inlineAutocomplete", !1),
		inputAttributes: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		inputClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		isAddAll: N(Boolean, "isAddAll", !1),
		isBottomSheetOnMobile: N(Boolean, "isBottomSheetOnMobile", !0),
		isClearButton: N(Boolean, "isClearButton", !0),
		isDataSimpleArray: {
			type: Boolean,
			required: !1
		},
		isHide: {
			type: Boolean,
			required: !1
		},
		isLabelFloat: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		isOnlyFromList: {
			type: Boolean,
			required: !1
		},
		isRemoveAll: N(Boolean, "isRemoveAll", !1),
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isSortable: N(Boolean, "isSortable", !1),
		keyDisabled: {
			type: String,
			required: !1,
			default: void 0
		},
		keyGroup: {
			type: String,
			required: !1,
			default: void 0
		},
		keyId: {
			type: String,
			required: !1,
			default: "id"
		},
		keyLabel: {
			type: String,
			required: !1,
			default: "label"
		},
		keyLabelCallback: {
			type: Function,
			required: !1,
			default: void 0
		},
		label: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		labelClass: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		hideLabelDescriptionWithoutTranslation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		labelDescription: {
			type: String,
			required: !1,
			default: void 0
		},
		labelPosition: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => [
				"float",
				"inset",
				"top"
			].indexOf(e) !== -1
		},
		labelScreenReader: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		maxItems: N(Number, "maxItems", 10),
		maxTags: {
			type: Number,
			required: !1,
			default: void 0
		},
		maxlength: {
			type: Number,
			required: !1,
			default: void 0
		},
		maxVisibleTags: N(Number, "maxVisibleTags", void 0),
		minLength: N(Number, "minLength", 1),
		modelDependencies: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		modelKey: {
			type: String,
			required: !1,
			default: void 0,
			validator: (e) => ["id"].indexOf(e) !== -1
		},
		modelUndefined: {
			type: [
				Array,
				Object,
				String
			],
			required: !1,
			default: () => []
		},
		modelValue: {
			type: Array,
			required: !1,
			default: void 0
		},
		openOnFocus: N(Boolean, "openOnFocus", !1),
		placeholder: {
			type: String,
			required: !1,
			default: void 0
		},
		popperContainerId: {
			type: String,
			required: !1,
			default: "a_tooltip_container"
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
		required: {
			type: Boolean,
			required: !1,
			default: !1
		},
		searchApiKey: N(String, "searchApiKey", "search"),
		size: {
			type: String,
			required: !1,
			default: () => i({
				componentName: "AInputTags",
				propName: "size",
				defaultValue: "medium"
			}),
			validator: (e) => [
				"small",
				"medium",
				"large"
			].indexOf(e) !== -1
		},
		tagClass: {
			type: [
				String,
				Object,
				Array,
				Function
			],
			required: !1,
			default: void 0
		},
		searchTimeout: N(Number, "searchTimeout", 300),
		separators: {
			type: Array,
			required: !1,
			default: () => ["Enter", ","]
		},
		texts: N(Object, "texts", {}),
		transform: {
			type: Function,
			required: !1,
			default: void 0
		},
		translateData: {
			type: Boolean,
			required: !1
		},
		type: {
			type: String,
			required: !1,
			default: "tags"
		},
		url: {
			type: String,
			required: !1,
			default: void 0
		},
		urlParams: {
			type: Object,
			required: !1,
			default: void 0
		},
		urlRetrieve: {
			type: String,
			required: !1,
			default: void 0
		},
		urlTemplateData: {
			type: Object,
			required: !1,
			default: () => ({})
		},
		validator: {
			type: Function,
			required: !1,
			default: void 0
		},
		zIndex: N([Number, String], "zIndex", void 0)
	},
	emits: ["select", "update:modelValue"],
	setup(e, i) {
		let { disabledAttribut: a } = g(e), { placeholderAttributes: o } = t(e), { attributesToExcludeFromRender: c } = s(e), { componentStyleHide: l } = _(e), { ariaDescribedbyLocal: u, changeModel: d, errorsId: f, helpTextId: p, htmlIdLocal: m, isErrors: x, isLabelFloatLocal: S, isLabelInset: C, labelDescriptionId: E } = h(e, i), j = T(() => ({
			...M,
			...e.texts
		})), N = T(() => !!(e.url || e.data?.length)), P = D(void 0), F = D(!1), I = O(void 0), L = () => I.value?.value || [], R = (t) => {
			let n = y(t, { ignoreDiacritics: e.ignoreDiacritics }).folded;
			return L().find((t) => y(t[r], { ignoreDiacritics: e.ignoreDiacritics }).folded === n);
		}, ne = (e) => !!R(e), z = T(() => e.modelKey === "id"), B = O({}), V = (e) => {
			if (!z.value) return String(e);
			let t = L().find((t) => String(t[n]) === String(e));
			return t ? String(t[r]) : B.value[String(e)] ?? String(e);
		}, H = w(e, {
			changeModel: d,
			getLabel: V,
			isInData: ne,
			textsLocal: j,
			toValue: (e) => {
				if (!z.value) return e;
				let t = R(e);
				return t ? t[n] : e;
			}
		}), { addTags: U, inputRef: W, inputValue: G, tags: K } = H, q = b(e, i, {
			changeModel: d,
			htmlIdLocal: m,
			inputRef: W,
			isExcluded: (t) => {
				let i = String(z.value ? t[n] : t[r]).toLowerCase();
				return !e.allowDuplicates && K.value.some((e) => String(e).toLowerCase() === i);
			},
			onSelectOption: ({ id: e, label: t }) => {
				B.value = {
					...B.value,
					[String(e)]: t
				}, G.value = t, H.addInputValue(), G.value = "";
			},
			referenceRef: P,
			setText: (e) => {
				G.value = e;
			},
			text: G,
			textsLocal: j
		});
		I.value = q.dataLocal;
		let { urlLocal: J } = ee(e), { getListHttp: Y } = v();
		te([K, z], () => {
			if (!z.value || !(e.urlRetrieve || J.value)) return;
			let t = K.value.filter((e) => V(e) === String(e) && !R(String(e)));
			t.length && Y({
				url: e.urlRetrieve || J.value,
				urlParams: {
					...e.urlParams || {},
					[e.keyId]: t,
					limit: t.length
				}
			}).then((t) => {
				let n = { ...B.value };
				(t || []).forEach((t) => {
					n[String(k(t, e.keyId))] = A(e.keyLabelCallback) ? e.keyLabelCallback({ item: t }) : k(t, e.keyLabel);
				}), B.value = n;
			}, () => {});
		}, { immediate: !0 });
		let X = T(() => q.suggestions.value.filter((e) => !q.isItemDisabled(e))), Z = () => {
			U(X.value.map((e) => e[r])), G.value = "", q.close();
		}, re = (e) => {
			H.onInput(e), N.value && q.onInput(e);
		}, ie = (t) => {
			if (t.key === "Escape" && H.editIndex.value !== -1) {
				q.close(), H.onKeydown(t);
				return;
			}
			if (N.value) {
				if (e.isAddAll && q.isOpen.value && t.key === "Enter" && (t.ctrlKey || t.metaKey)) {
					t.preventDefault(), Z();
					return;
				}
				if (q.onKeydown(t), t.defaultPrevented) return;
			}
			let n = G.value;
			H.onKeydown(t), N.value && n && !G.value && q.close();
		}, ae = () => {
			N.value && q.onBlur(), H.onBlur();
		}, oe = () => {
			N.value && q.onFocus();
		}, Q = T(() => !e.maxVisibleTags || F.value ? K.value : K.value.slice(0, e.maxVisibleTags)), se = T(() => K.value.length - Q.value.length), $ = T(() => !!e.maxVisibleTags && K.value.length > e.maxVisibleTags), ce = T(() => !!(e.isClearButton && G.value && !e.disabled)), le = () => {
			G.value = "", q.close(), W.value?.focus();
		}, ue = T(() => ({
			small: "a_form_control_small",
			large: "a_form_control_large"
		})[e.size]), de = (t, n) => A(e.tagClass) ? e.tagClass({
			tag: t,
			label: V(t),
			index: n
		}) : e.tagClass;
		return i.expose({ focus: H.focus }), {
			...q,
			placeholderAttributes: o,
			addableSuggestions: X,
			addAllFound: Z,
			announcement: H.announcement,
			clearText: le,
			editIndex: H.editIndex,
			feedback: H.feedback,
			flashIndex: H.flashIndex,
			getLabel: V,
			getTagClass: de,
			isClearButtonLocal: ce,
			isLabelFloatLocal: S,
			isLabelInset: C,
			onDragover: H.onDragover,
			onDragstart: H.onDragstart,
			onDrop: H.onDrop,
			sizeClass: ue,
			startEdit: H.startEdit,
			ariaDescribedbyLocal: u,
			attributesToExcludeFromRender: c,
			componentStyleHide: l,
			controlRef: P,
			disabledAttribut: a,
			errorsId: f,
			hasSuggestions: N,
			helpTextId: p,
			hiddenTagsCount: se,
			htmlIdLocal: m,
			inputRef: W,
			inputValueTags: G,
			isErrors: x,
			isExpanded: F,
			isMaxReached: H.isMaxReached,
			isMoreButton: $,
			labelDescriptionId: E,
			listRef: H.listRef,
			onBlur: ae,
			onFocus: oe,
			onInput: re,
			onKeydown: ie,
			onPaste: H.onPaste,
			onTagKeydown: H.onTagKeydown,
			removeAll: H.removeAll,
			removeTag: H.removeTag,
			tags: K,
			translate: H.translate,
			visibleTags: Q
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return E(p, {
			...this.$attrs,
			valueParentClass: this.readonlyValueParentClass,
			id: this.htmlIdLocal,
			alwaysTranslate: this.alwaysTranslate,
			excludeRenderAttributes: this.excludeRenderAttributes,
			extra: this.extra,
			helpText: this.helpText,
			hideHelpTextWithoutTranslation: this.hideHelpTextWithoutTranslation,
			label: this.label,
			labelClass: this.labelClass,
			labelScreenReader: this.labelScreenReader,
			modelValue: this.tags.map(this.getLabel).join(", "),
			readonlyDefault: this.readonlyDefault,
			required: this.required,
			style: this.componentStyleHide
		});
		let t = `${this.htmlIdLocal}_hint`, n = `${this.htmlIdLocal}_counter`, r = `${this.htmlIdLocal}_tags`, i = `${this.htmlIdLocal}_listbox`, o = !!(this.label || this.labelScreenReader), s = this.isAddAll && this.hasSuggestions, h = !!(this.isErrors && this.errorIcon), g = [
			this.iconAppend,
			this.isClearButtonLocal,
			this.loading
		].filter(Boolean).length, _ = g ? [
			"",
			"a_form_element_with_one_btn",
			"a_form_element_with_two_btns",
			"a_form_element_with_three_btns"
		][g] : void 0, v = this.hasSuggestions ? {
			role: "combobox",
			"aria-activedescendant": this.activeId,
			"aria-autocomplete": this.inlineAutocomplete ? "both" : "list",
			"aria-controls": i,
			"aria-expanded": this.isListVisible ? "true" : "false"
		} : {};
		return E("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [E("div", { class: ["a_form_element__parent", {
			a_form_element__parent_float: this.isLabelFloatLocal,
			a_form_element__parent_inset: this.isLabelInset,
			a_form_element__parent_float_has_error_icon: h,
			a_form_element__parent_not_empty: this.tags.length > 0 || !!this.inputValueTags,
			a_form_element__parent_float_has_icon_prepend: this.iconPrepend,
			a_form_element__parent_float_has_two_icons_prepend: this.iconPrepend && h
		}] }, [
			o && E(f, {
				id: this.htmlIdLocal,
				alwaysTranslate: this.alwaysTranslate,
				extra: this.extra,
				isError: this.isErrors,
				isLabelFloat: this.isLabelFloatLocal,
				label: this.label,
				labelClass: this.labelClass,
				labelScreenReader: this.labelScreenReader,
				required: this.required
			}),
			E(d, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			E("div", { class: "a_form_element a_combobox" }, [
				h && E(e, {
					icon: this.errorIcon,
					class: "a_input__icon_error"
				}),
				this.iconPrepend && E(e, {
					icon: this.iconPrepend,
					class: "a_input__icon_prepend"
				}),
				E("div", {
					ref: "controlRef",
					class: [
						"a_form_control a_input_tags",
						this.sizeClass,
						_,
						{
							a_form_control_invalid: this.isErrors,
							disabled: this.disabled
						}
					]
				}, [
					this.visibleTags.length > 0 && E("ul", {
						ref: "listRef",
						id: r,
						class: "a_input_tags__list",
						role: "list"
					}, this.visibleTags.map((t, n) => {
						let r = this.getLabel(t), i = this.translate("remove", { tag: r });
						return E("li", {
							key: `${t}_${n}`,
							class: [
								"a_input_tags__tag",
								this.getTagClass(t, n),
								{
									a_input_tags__tag_flash: n === this.flashIndex,
									a_input_tags__tag_sortable: this.isSortable
								}
							],
							draggable: this.isSortable && !this.disabled ? "true" : void 0,
							onDragstart: this.isSortable ? (e) => this.onDragstart(e, n) : void 0,
							onDragover: this.isSortable ? this.onDragover : void 0,
							onDrop: this.isSortable ? (e) => this.onDrop(e, n) : void 0
						}, [E("span", {
							class: "a_input_tags__text",
							onDblclick: () => this.startEdit(n)
						}, r), E("button", {
							type: "button",
							class: "a_input_tags__remove",
							disabled: this.disabledAttribut,
							"aria-label": i,
							title: i,
							onClick: () => this.removeTag(n),
							onKeydown: (e) => this.onTagKeydown(e, n)
						}, [E(e, {
							icon: c,
							class: "a_input_tags__remove__icon"
						})])]);
					})),
					this.isMoreButton && E("button", {
						type: "button",
						class: "a_input_tags__more",
						"aria-controls": r,
						"aria-expanded": this.isExpanded ? "true" : "false",
						onClick: () => {
							this.isExpanded = !this.isExpanded;
						}
					}, this.isExpanded ? this.translate("showLess") : [`+${this.hiddenTagsCount}`, E("span", { class: "a_sr_only" }, ` ${this.translate("showMore", { count: this.hiddenTagsCount })}`)]),
					E("input", {
						ref: "inputRef",
						id: this.htmlIdLocal,
						type: "text",
						class: ["a_input_tags__input", this.inputClass],
						value: this.hasSuggestions ? this.inputValue : this.inputValueTags,
						...this.isMaxReached ? {} : this.placeholderAttributes,
						disabled: this.disabledAttribut,
						autocomplete: "off",
						"aria-required": this.required ? "true" : void 0,
						"aria-invalid": this.isErrors ? "true" : void 0,
						"aria-describedby": [
							t,
							this.maxTags ? n : void 0,
							this.ariaDescribedbyLocal
						].filter(Boolean).join(" "),
						...v,
						...this.inputAttributes,
						onBlur: this.onBlur,
						onFocus: this.onFocus,
						onInput: this.onInput,
						onKeydown: this.onKeydown,
						onPaste: this.onPaste
					}),
					this.maxTags && E("span", {
						"aria-hidden": "true",
						class: "a_input_tags__counter"
					}, `${this.tags.length} / ${this.maxTags}`)
				]),
				g > 0 && E("div", { class: "a_form_control__actions a_input_tags__actions" }, [
					this.loading && E(a, {
						class: "a_spinner_small",
						"aria-hidden": "true"
					}),
					this.iconAppend && E(e, {
						icon: this.iconAppend,
						class: "a_input__icon_append"
					}),
					this.isClearButtonLocal && E(m, {
						alwaysTranslate: this.alwaysTranslate,
						disabled: this.disabled,
						onClear: this.clearText
					})
				]),
				this.hasSuggestions && S(this, {
					listboxId: i,
					hasLabel: o,
					footer: s && this.isListVisible && this.addableSuggestions.length > 0 ? E("div", { class: "a_input_tags__add_all" }, [E("button", {
						type: "button",
						class: "a_btn a_btn_link a_btn_small",
						tabindex: -1,
						onClick: this.addAllFound
					}, this.translate("addAll", { count: this.addableSuggestions.length }))]) : null
				}),
				E("span", {
					id: t,
					class: "a_sr_only"
				}, [
					this.translate("hint"),
					s ? ` ${this.translate("hintAddAll")}` : "",
					this.isSortable ? ` ${this.translate("hintSortable")}` : ""
				]),
				this.feedback && E("div", {
					"aria-hidden": "true",
					class: "a_input_tags__feedback"
				}, this.feedback),
				this.maxTags && E("span", {
					id: n,
					class: "a_sr_only"
				}, this.translate("counter", {
					count: this.tags.length,
					max: this.maxTags
				})),
				E("span", {
					class: "a_sr_only",
					role: "status"
				}, this.announcement),
				this.hasSuggestions && C(this)
			]),
			this.isRemoveAll && this.tags.length > 0 && E("button", {
				type: "button",
				class: "a_btn a_btn_link a_btn_small a_input_tags__remove_all",
				disabled: this.disabledAttribut,
				onClick: this.removeAll
			}, this.translate("removeAll")),
			E(u, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && E(l, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
//#endregion
export { M as TEXTS_DEFAULT, P as default };
