import e from "../AErrorsText/AErrorsText.js";
import t from "../AFormElementBtnClear/AFormElementBtnClear.js";
import n from "../AFormHelpText/AFormHelpText.js";
import r from "../AFormLabelDescription/AFormLabelDescription.js";
import i from "../AFormReadonly/AFormReadonly.js";
import a from "../../AIcon/AIcon.js";
import o from "../ALabel/ALabel.js";
import s from "../../ASpinner/ASpinner.js";
import c from "../../compositionAPI/AHttpAPI.js";
import l, { TEXTS_SUGGESTIONS_DEFAULT as u } from "../ACombobox/compositionAPI/ComboboxAPI.js";
import d from "../../ATranslation/compositionAPI/PlaceholderAPI.js";
import f from "./compositionAPI/TagsAPI.js";
import p from "../compositionApi/UIExcludeRenderAttributesAPI.js";
import m from "../compositionApi/UiAPI.js";
import h from "../compositionApi/UiDisabledAPI.js";
import g from "../compositionApi/UiStyleHideAPI.js";
import _ from "../compositionApi/UiUrlAPI.js";
import { getFloatingProps as v } from "../../compositionAPI/AFloatingAPI.js";
import { getVirtualProps as y } from "../../compositionAPI/VirtualListAPI.js";
import "../../AIcon/Icons/Close.js";
import { AKeyId as b, AKeyLabel as x } from "../../const/AKeys.js";
import { foldText as S } from "../ACombobox/utils/text.js";
import { getPropDefault as C } from "../../plugins/AComponentsPlugin.js";
import { renderListboxPopup as w, renderListboxStatus as T } from "../ACombobox/utils/render.js";
import { computed as E, h as D, ref as O, shallowRef as k, watch as ee } from "vue";
import { get as A, isFunction as j, uniqueId as M } from "lodash-es";
// src/ui/AInputTags/AInputTags.js
var N = {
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
	...u
}, P = (e, t, n) => ({
	type: e,
	required: !1,
	default: () => C({
		componentName: "AInputTags",
		propName: t,
		defaultValue: n
	})
}), F = {
	name: "AInputTags",
	inheritAttrs: !1,
	props: {
		addOnBlur: P(Boolean, "addOnBlur", !0),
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
			default: () => C({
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
			default: () => M("a_input_tags_")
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
		ignoreDiacritics: P(Boolean, "ignoreDiacritics", !0),
		inBody: P(Boolean, "inBody", !0),
		...v({
			componentName: "AInputTags",
			floatingOffset: 4,
			floatingShift: {
				use: !0,
				padding: 8
			}
		}),
		inlineAutocomplete: P(Boolean, "inlineAutocomplete", !1),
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
		isAddAll: P(Boolean, "isAddAll", !1),
		isBottomSheetOnMobile: P(Boolean, "isBottomSheetOnMobile", !0),
		isClearButton: P(Boolean, "isClearButton", !0),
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
		isRemoveAll: P(Boolean, "isRemoveAll", !1),
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isSortable: P(Boolean, "isSortable", !1),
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
		maxItems: P(Number, "maxItems", 10),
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
		maxVisibleTags: P(Number, "maxVisibleTags", void 0),
		minLength: P(Number, "minLength", 1),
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
		openOnFocus: P(Boolean, "openOnFocus", !1),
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
		searchApiKey: P(String, "searchApiKey", "search"),
		size: {
			type: String,
			required: !1,
			default: () => C({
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
		searchTimeout: P(Number, "searchTimeout", 300),
		separators: {
			type: Array,
			required: !1,
			default: () => ["Enter", ","]
		},
		texts: P(Object, "texts", {}),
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
		zIndex: P([Number, String], "zIndex", void 0),
		...y({ componentName: "AInputTags" })
	},
	emits: ["select", "update:modelValue"],
	setup(e, t) {
		let { disabledAttribut: n } = h(e), { placeholderAttributes: r } = d(e), { attributesToExcludeFromRender: i } = p(e), { componentStyleHide: a } = g(e), { ariaDescribedbyLocal: o, changeModel: s, errorsId: u, helpTextId: v, htmlIdLocal: y, isErrors: C, isLabelFloatLocal: w, isLabelInset: T, labelDescriptionId: D } = m(e, t), M = E(() => ({
			...N,
			...e.texts
		})), P = E(() => !!(e.url || e.data?.length)), F = O(void 0), I = O(!1), L = k(void 0), R = () => L.value?.value || [], z = (t) => {
			let n = S(t, { ignoreDiacritics: e.ignoreDiacritics }).folded;
			return R().find((t) => S(t[x], { ignoreDiacritics: e.ignoreDiacritics }).folded === n);
		}, te = (e) => !!z(e), B = E(() => e.modelKey === "id"), V = k({}), H = (e) => {
			if (!B.value) return String(e);
			let t = R().find((t) => String(t[b]) === String(e));
			return t ? String(t[x]) : V.value[String(e)] ?? String(e);
		}, U = f(e, {
			changeModel: s,
			getLabel: H,
			isInData: te,
			textsLocal: M,
			toValue: (e) => {
				if (!B.value) return e;
				let t = z(e);
				return t ? t[b] : e;
			}
		}), { addTags: W, inputRef: G, inputValue: K, tags: q } = U, J = l(e, t, {
			changeModel: s,
			htmlIdLocal: y,
			inputRef: G,
			isExcluded: (t) => {
				let n = String(B.value ? t[b] : t[x]).toLowerCase();
				return !e.allowDuplicates && q.value.some((e) => String(e).toLowerCase() === n);
			},
			onSelectOption: ({ id: e, label: t }) => {
				V.value = {
					...V.value,
					[String(e)]: t
				}, K.value = t, U.addInputValue(), K.value = "";
			},
			referenceRef: F,
			setText: (e) => {
				K.value = e;
			},
			text: K,
			textsLocal: M
		});
		L.value = J.dataLocal;
		let { urlLocal: Y } = _(e), { getListHttp: X } = c();
		ee([q, B], () => {
			if (!B.value || !(e.urlRetrieve || Y.value)) return;
			let t = q.value.filter((e) => H(e) === String(e) && !z(String(e)));
			t.length && X({
				url: e.urlRetrieve || Y.value,
				urlParams: {
					...e.urlParams || {},
					[e.keyId]: t,
					limit: t.length
				}
			}).then((t) => {
				let n = { ...V.value };
				(t || []).forEach((t) => {
					n[String(A(t, e.keyId))] = j(e.keyLabelCallback) ? e.keyLabelCallback({ item: t }) : A(t, e.keyLabel);
				}), V.value = n;
			}, () => {});
		}, { immediate: !0 });
		let Z = E(() => J.suggestions.value.filter((e) => !J.isItemDisabled(e))), Q = () => {
			W(Z.value.map((e) => e[x])), K.value = "", J.close();
		}, ne = (e) => {
			U.onInput(e), P.value && J.onInput(e);
		}, re = (t) => {
			if (t.key === "Escape" && U.editIndex.value !== -1) {
				J.close(), U.onKeydown(t);
				return;
			}
			if (P.value) {
				if (e.isAddAll && J.isOpen.value && t.key === "Enter" && (t.ctrlKey || t.metaKey)) {
					t.preventDefault(), Q();
					return;
				}
				if (J.onKeydown(t), t.defaultPrevented) return;
			}
			let n = K.value;
			U.onKeydown(t), P.value && n && !K.value && J.close();
		}, ie = () => {
			P.value && J.onBlur(), U.onBlur();
		}, ae = () => {
			P.value && J.onFocus();
		}, $ = E(() => !e.maxVisibleTags || I.value ? q.value : q.value.slice(0, e.maxVisibleTags)), oe = E(() => q.value.length - $.value.length), se = E(() => !!e.maxVisibleTags && q.value.length > e.maxVisibleTags), ce = E(() => !!(e.isClearButton && K.value && !e.disabled)), le = () => {
			K.value = "", J.close(), G.value?.focus();
		}, ue = E(() => ({
			small: "a_form_control_small",
			large: "a_form_control_large"
		})[e.size]), de = (t, n) => j(e.tagClass) ? e.tagClass({
			tag: t,
			label: H(t),
			index: n
		}) : e.tagClass;
		return t.expose({ focus: U.focus }), {
			...J,
			placeholderAttributes: r,
			addableSuggestions: Z,
			addAllFound: Q,
			announcement: U.announcement,
			clearText: le,
			editIndex: U.editIndex,
			feedback: U.feedback,
			flashIndex: U.flashIndex,
			getLabel: H,
			getTagClass: de,
			isClearButtonLocal: ce,
			isLabelFloatLocal: w,
			isLabelInset: T,
			onDragover: U.onDragover,
			onDragstart: U.onDragstart,
			onDrop: U.onDrop,
			sizeClass: ue,
			startEdit: U.startEdit,
			ariaDescribedbyLocal: o,
			attributesToExcludeFromRender: i,
			componentStyleHide: a,
			controlRef: F,
			disabledAttribut: n,
			errorsId: u,
			hasSuggestions: P,
			helpTextId: v,
			hiddenTagsCount: oe,
			htmlIdLocal: y,
			inputRef: G,
			inputValueTags: K,
			isErrors: C,
			isExpanded: I,
			isMaxReached: U.isMaxReached,
			isMoreButton: se,
			labelDescriptionId: D,
			listRef: U.listRef,
			onBlur: ie,
			onFocus: ae,
			onInput: ne,
			onKeydown: re,
			onPaste: U.onPaste,
			onTagKeydown: U.onTagKeydown,
			removeAll: U.removeAll,
			removeTag: U.removeTag,
			tags: q,
			translate: U.translate,
			visibleTags: $
		};
	},
	render() {
		if (!this.isRender) return null;
		if (this.readonly) return D(i, {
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
		let c = `${this.htmlIdLocal}_hint`, l = `${this.htmlIdLocal}_counter`, u = `${this.htmlIdLocal}_tags`, d = `${this.htmlIdLocal}_listbox`, f = !!(this.label || this.labelScreenReader), p = this.isAddAll && this.hasSuggestions, m = !!(this.isErrors && this.errorIcon), h = [
			this.iconAppend,
			this.isClearButtonLocal,
			this.loading
		].filter(Boolean).length, g = h ? [
			"",
			"a_form_element_with_one_btn",
			"a_form_element_with_two_btns",
			"a_form_element_with_three_btns"
		][h] : void 0, _ = this.hasSuggestions ? {
			role: "combobox",
			"aria-activedescendant": this.activeId,
			"aria-autocomplete": this.inlineAutocomplete ? "both" : "list",
			"aria-controls": d,
			"aria-expanded": this.isListVisible ? "true" : "false"
		} : {};
		return D("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [D("div", { class: ["a_form_element__parent", {
			a_form_element__parent_float: this.isLabelFloatLocal,
			a_form_element__parent_inset: this.isLabelInset,
			a_form_element__parent_float_has_error_icon: m,
			a_form_element__parent_not_empty: this.tags.length > 0 || !!this.inputValueTags,
			a_form_element__parent_float_has_icon_prepend: this.iconPrepend,
			a_form_element__parent_float_has_two_icons_prepend: this.iconPrepend && m
		}] }, [
			f && D(o, {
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
			D(r, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			D("div", { class: "a_form_element a_combobox" }, [
				m && D(a, {
					icon: this.errorIcon,
					class: "a_input__icon_error"
				}),
				this.iconPrepend && D(a, {
					icon: this.iconPrepend,
					class: "a_input__icon_prepend"
				}),
				D("div", {
					ref: "controlRef",
					class: [
						"a_form_control a_input_tags",
						this.sizeClass,
						g,
						{
							a_form_control_invalid: this.isErrors,
							disabled: this.disabled
						}
					]
				}, [
					this.visibleTags.length > 0 && D("ul", {
						ref: "listRef",
						id: u,
						class: "a_input_tags__list",
						role: "list"
					}, this.visibleTags.map((e, t) => {
						let n = this.getLabel(e), r = this.translate("remove", { tag: n });
						return D("li", {
							key: `${e}_${t}`,
							class: [
								"a_input_tags__tag",
								this.getTagClass(e, t),
								{
									a_input_tags__tag_flash: t === this.flashIndex,
									a_input_tags__tag_sortable: this.isSortable
								}
							],
							draggable: this.isSortable && !this.disabled ? "true" : void 0,
							onDragstart: this.isSortable ? (e) => this.onDragstart(e, t) : void 0,
							onDragover: this.isSortable ? this.onDragover : void 0,
							onDrop: this.isSortable ? (e) => this.onDrop(e, t) : void 0
						}, [D("span", {
							class: "a_input_tags__text",
							onDblclick: () => this.startEdit(t)
						}, n), D("button", {
							type: "button",
							class: "a_input_tags__remove",
							disabled: this.disabledAttribut,
							"aria-label": r,
							title: r,
							onClick: () => this.removeTag(t),
							onKeydown: (e) => this.onTagKeydown(e, t)
						}, [D(a, {
							icon: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" viewBox=\"0 0 16 16\" aria-hidden=\"true\">\n  <path d=\"M3.5 3.5l9 9M12.5 3.5l-9 9\"/>\n</svg>",
							class: "a_input_tags__remove__icon"
						})])]);
					})),
					this.isMoreButton && D("button", {
						type: "button",
						class: "a_input_tags__more",
						"aria-controls": u,
						"aria-expanded": this.isExpanded ? "true" : "false",
						onClick: () => {
							this.isExpanded = !this.isExpanded;
						}
					}, this.isExpanded ? this.translate("showLess") : [`+${this.hiddenTagsCount}`, D("span", { class: "a_sr_only" }, ` ${this.translate("showMore", { count: this.hiddenTagsCount })}`)]),
					D("input", {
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
							c,
							this.maxTags ? l : void 0,
							this.ariaDescribedbyLocal
						].filter(Boolean).join(" "),
						..._,
						...this.inputAttributes,
						onBlur: this.onBlur,
						onFocus: this.onFocus,
						onInput: this.onInput,
						onKeydown: this.onKeydown,
						onPaste: this.onPaste
					}),
					this.maxTags && D("span", {
						"aria-hidden": "true",
						class: "a_input_tags__counter"
					}, `${this.tags.length} / ${this.maxTags}`)
				]),
				h > 0 && D("div", { class: "a_form_control__actions a_input_tags__actions" }, [
					this.loading && D(s, {
						class: "a_spinner_small",
						"aria-hidden": "true"
					}),
					this.iconAppend && D(a, {
						icon: this.iconAppend,
						class: "a_input__icon_append"
					}),
					this.isClearButtonLocal && D(t, {
						alwaysTranslate: this.alwaysTranslate,
						disabled: this.disabled,
						onClear: this.clearText
					})
				]),
				this.hasSuggestions && w(this, {
					listboxId: d,
					hasLabel: f,
					footer: p && this.isListVisible && this.addableSuggestions.length > 0 ? D("div", { class: "a_input_tags__add_all" }, [D("button", {
						type: "button",
						class: "a_btn a_btn_link a_btn_small",
						tabindex: -1,
						onClick: this.addAllFound
					}, this.translate("addAll", { count: this.addableSuggestions.length }))]) : null
				}),
				D("span", {
					id: c,
					class: "a_sr_only"
				}, [
					this.translate("hint"),
					p ? ` ${this.translate("hintAddAll")}` : "",
					this.isSortable ? ` ${this.translate("hintSortable")}` : ""
				]),
				this.feedback && D("div", {
					"aria-hidden": "true",
					class: "a_input_tags__feedback"
				}, this.feedback),
				this.maxTags && D("span", {
					id: l,
					class: "a_sr_only"
				}, this.translate("counter", {
					count: this.tags.length,
					max: this.maxTags
				})),
				D("span", {
					class: "a_sr_only",
					role: "status"
				}, this.announcement),
				this.hasSuggestions && T(this)
			]),
			this.isRemoveAll && this.tags.length > 0 && D("button", {
				type: "button",
				class: "a_btn a_btn_link a_btn_small a_input_tags__remove_all",
				disabled: this.disabledAttribut,
				onClick: this.removeAll
			}, this.translate("removeAll")),
			D(n, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && D(e, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
export { N as TEXTS_DEFAULT, F as default };
