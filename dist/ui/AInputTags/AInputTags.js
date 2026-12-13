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
import { getVirtualProps as b } from "../../compositionAPI/VirtualListAPI.js";
import x, { TEXTS_SUGGESTIONS_DEFAULT as S } from "../ACombobox/compositionAPI/ComboboxAPI.js";
import { renderListboxPopup as C, renderListboxStatus as w } from "../ACombobox/utils/render.js";
import T from "./compositionAPI/TagsAPI.js";
import { computed as E, h as D, ref as O, shallowRef as k, watch as A } from "vue";
import { get as j, isFunction as M, uniqueId as N } from "lodash-es";
//#region src/ui/AInputTags/AInputTags.js
var P = {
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
	...S
}, F = (e, t, n) => ({
	type: e,
	required: !1,
	default: () => i({
		componentName: "AInputTags",
		propName: t,
		defaultValue: n
	})
}), I = {
	name: "AInputTags",
	inheritAttrs: !1,
	props: {
		addOnBlur: F(Boolean, "addOnBlur", !0),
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
			default: () => N("a_input_tags_")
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
		ignoreDiacritics: F(Boolean, "ignoreDiacritics", !0),
		inBody: F(Boolean, "inBody", !0),
		...o({
			componentName: "AInputTags",
			floatingOffset: 4,
			floatingShift: {
				use: !0,
				padding: 8
			}
		}),
		inlineAutocomplete: F(Boolean, "inlineAutocomplete", !1),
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
		isAddAll: F(Boolean, "isAddAll", !1),
		isBottomSheetOnMobile: F(Boolean, "isBottomSheetOnMobile", !0),
		isClearButton: F(Boolean, "isClearButton", !0),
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
		isRemoveAll: F(Boolean, "isRemoveAll", !1),
		isRender: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isSortable: F(Boolean, "isSortable", !1),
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
		maxItems: F(Number, "maxItems", 10),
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
		maxVisibleTags: F(Number, "maxVisibleTags", void 0),
		minLength: F(Number, "minLength", 1),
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
		openOnFocus: F(Boolean, "openOnFocus", !1),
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
		searchApiKey: F(String, "searchApiKey", "search"),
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
		searchTimeout: F(Number, "searchTimeout", 300),
		separators: {
			type: Array,
			required: !1,
			default: () => ["Enter", ","]
		},
		texts: F(Object, "texts", {}),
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
		zIndex: F([Number, String], "zIndex", void 0),
		...b({ componentName: "AInputTags" })
	},
	emits: ["select", "update:modelValue"],
	setup(e, i) {
		let { disabledAttribut: a } = g(e), { placeholderAttributes: o } = t(e), { attributesToExcludeFromRender: c } = s(e), { componentStyleHide: l } = _(e), { ariaDescribedbyLocal: u, changeModel: d, errorsId: f, helpTextId: p, htmlIdLocal: m, isErrors: b, isLabelFloatLocal: S, isLabelInset: C, labelDescriptionId: w } = h(e, i), D = E(() => ({
			...P,
			...e.texts
		})), N = E(() => !!(e.url || e.data?.length)), F = O(void 0), I = O(!1), L = k(void 0), R = () => L.value?.value || [], z = (t) => {
			let n = y(t, { ignoreDiacritics: e.ignoreDiacritics }).folded;
			return R().find((t) => y(t[r], { ignoreDiacritics: e.ignoreDiacritics }).folded === n);
		}, te = (e) => !!z(e), B = E(() => e.modelKey === "id"), V = k({}), H = (e) => {
			if (!B.value) return String(e);
			let t = R().find((t) => String(t[n]) === String(e));
			return t ? String(t[r]) : V.value[String(e)] ?? String(e);
		}, U = T(e, {
			changeModel: d,
			getLabel: H,
			isInData: te,
			textsLocal: D,
			toValue: (e) => {
				if (!B.value) return e;
				let t = z(e);
				return t ? t[n] : e;
			}
		}), { addTags: W, inputRef: G, inputValue: K, tags: q } = U, J = x(e, i, {
			changeModel: d,
			htmlIdLocal: m,
			inputRef: G,
			isExcluded: (t) => {
				let i = String(B.value ? t[n] : t[r]).toLowerCase();
				return !e.allowDuplicates && q.value.some((e) => String(e).toLowerCase() === i);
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
			textsLocal: D
		});
		L.value = J.dataLocal;
		let { urlLocal: Y } = ee(e), { getListHttp: X } = v();
		A([q, B], () => {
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
					n[String(j(t, e.keyId))] = M(e.keyLabelCallback) ? e.keyLabelCallback({ item: t }) : j(t, e.keyLabel);
				}), V.value = n;
			}, () => {});
		}, { immediate: !0 });
		let Z = E(() => J.suggestions.value.filter((e) => !J.isItemDisabled(e))), Q = () => {
			W(Z.value.map((e) => e[r])), K.value = "", J.close();
		}, ne = (e) => {
			U.onInput(e), N.value && J.onInput(e);
		}, re = (t) => {
			if (t.key === "Escape" && U.editIndex.value !== -1) {
				J.close(), U.onKeydown(t);
				return;
			}
			if (N.value) {
				if (e.isAddAll && J.isOpen.value && t.key === "Enter" && (t.ctrlKey || t.metaKey)) {
					t.preventDefault(), Q();
					return;
				}
				if (J.onKeydown(t), t.defaultPrevented) return;
			}
			let n = K.value;
			U.onKeydown(t), N.value && n && !K.value && J.close();
		}, ie = () => {
			N.value && J.onBlur(), U.onBlur();
		}, ae = () => {
			N.value && J.onFocus();
		}, $ = E(() => !e.maxVisibleTags || I.value ? q.value : q.value.slice(0, e.maxVisibleTags)), oe = E(() => q.value.length - $.value.length), se = E(() => !!e.maxVisibleTags && q.value.length > e.maxVisibleTags), ce = E(() => !!(e.isClearButton && K.value && !e.disabled)), le = () => {
			K.value = "", J.close(), G.value?.focus();
		}, ue = E(() => ({
			small: "a_form_control_small",
			large: "a_form_control_large"
		})[e.size]), de = (t, n) => M(e.tagClass) ? e.tagClass({
			tag: t,
			label: H(t),
			index: n
		}) : e.tagClass;
		return i.expose({ focus: U.focus }), {
			...J,
			placeholderAttributes: o,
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
			isLabelFloatLocal: S,
			isLabelInset: C,
			onDragover: U.onDragover,
			onDragstart: U.onDragstart,
			onDrop: U.onDrop,
			sizeClass: ue,
			startEdit: U.startEdit,
			ariaDescribedbyLocal: u,
			attributesToExcludeFromRender: c,
			componentStyleHide: l,
			controlRef: F,
			disabledAttribut: a,
			errorsId: f,
			hasSuggestions: N,
			helpTextId: p,
			hiddenTagsCount: oe,
			htmlIdLocal: m,
			inputRef: G,
			inputValueTags: K,
			isErrors: b,
			isExpanded: I,
			isMaxReached: U.isMaxReached,
			isMoreButton: se,
			labelDescriptionId: w,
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
		if (this.readonly) return D(p, {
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
		return D("div", {
			...this.$attrs,
			style: this.componentStyleHide,
			...this.attributesToExcludeFromRender
		}, [D("div", { class: ["a_form_element__parent", {
			a_form_element__parent_float: this.isLabelFloatLocal,
			a_form_element__parent_inset: this.isLabelInset,
			a_form_element__parent_float_has_error_icon: h,
			a_form_element__parent_not_empty: this.tags.length > 0 || !!this.inputValueTags,
			a_form_element__parent_float_has_icon_prepend: this.iconPrepend,
			a_form_element__parent_float_has_two_icons_prepend: this.iconPrepend && h
		}] }, [
			o && D(f, {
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
			D(d, {
				hideWithoutTranslation: this.hideLabelDescriptionWithoutTranslation,
				id: this.labelDescriptionId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.labelDescription,
				extra: this.extra,
				isLabelFloat: this.isLabelFloatLocal
			}),
			D("div", { class: "a_form_element a_combobox" }, [
				h && D(e, {
					icon: this.errorIcon,
					class: "a_input__icon_error"
				}),
				this.iconPrepend && D(e, {
					icon: this.iconPrepend,
					class: "a_input__icon_prepend"
				}),
				D("div", {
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
					this.visibleTags.length > 0 && D("ul", {
						ref: "listRef",
						id: r,
						class: "a_input_tags__list",
						role: "list"
					}, this.visibleTags.map((t, n) => {
						let r = this.getLabel(t), i = this.translate("remove", { tag: r });
						return D("li", {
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
						}, [D("span", {
							class: "a_input_tags__text",
							onDblclick: () => this.startEdit(n)
						}, r), D("button", {
							type: "button",
							class: "a_input_tags__remove",
							disabled: this.disabledAttribut,
							"aria-label": i,
							title: i,
							onClick: () => this.removeTag(n),
							onKeydown: (e) => this.onTagKeydown(e, n)
						}, [D(e, {
							icon: c,
							class: "a_input_tags__remove__icon"
						})])]);
					})),
					this.isMoreButton && D("button", {
						type: "button",
						class: "a_input_tags__more",
						"aria-controls": r,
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
					this.maxTags && D("span", {
						"aria-hidden": "true",
						class: "a_input_tags__counter"
					}, `${this.tags.length} / ${this.maxTags}`)
				]),
				g > 0 && D("div", { class: "a_form_control__actions a_input_tags__actions" }, [
					this.loading && D(a, {
						class: "a_spinner_small",
						"aria-hidden": "true"
					}),
					this.iconAppend && D(e, {
						icon: this.iconAppend,
						class: "a_input__icon_append"
					}),
					this.isClearButtonLocal && D(m, {
						alwaysTranslate: this.alwaysTranslate,
						disabled: this.disabled,
						onClear: this.clearText
					})
				]),
				this.hasSuggestions && C(this, {
					listboxId: i,
					hasLabel: o,
					footer: s && this.isListVisible && this.addableSuggestions.length > 0 ? D("div", { class: "a_input_tags__add_all" }, [D("button", {
						type: "button",
						class: "a_btn a_btn_link a_btn_small",
						tabindex: -1,
						onClick: this.addAllFound
					}, this.translate("addAll", { count: this.addableSuggestions.length }))]) : null
				}),
				D("span", {
					id: t,
					class: "a_sr_only"
				}, [
					this.translate("hint"),
					s ? ` ${this.translate("hintAddAll")}` : "",
					this.isSortable ? ` ${this.translate("hintSortable")}` : ""
				]),
				this.feedback && D("div", {
					"aria-hidden": "true",
					class: "a_input_tags__feedback"
				}, this.feedback),
				this.maxTags && D("span", {
					id: n,
					class: "a_sr_only"
				}, this.translate("counter", {
					count: this.tags.length,
					max: this.maxTags
				})),
				D("span", {
					class: "a_sr_only",
					role: "status"
				}, this.announcement),
				this.hasSuggestions && w(this)
			]),
			this.isRemoveAll && this.tags.length > 0 && D("button", {
				type: "button",
				class: "a_btn a_btn_link a_btn_small a_input_tags__remove_all",
				disabled: this.disabledAttribut,
				onClick: this.removeAll
			}, this.translate("removeAll")),
			D(u, {
				hideWithoutTranslation: this.hideHelpTextWithoutTranslation,
				id: this.helpTextId,
				alwaysTranslate: this.alwaysTranslate,
				html: this.helpText,
				extra: this.extra
			}),
			this.isErrors && D(l, {
				id: this.errorsId,
				alwaysTranslate: this.alwaysTranslate,
				errors: this.errors,
				errorsClass: this.errorsClass
			})
		])]);
	}
};
//#endregion
export { P as TEXTS_DEFAULT, I as default };
