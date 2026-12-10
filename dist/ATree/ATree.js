import e from "../AIcon/AIcon.js";
import t from "../ATranslation/ATranslation.js";
import { getHighlightParts as n, getJsonValueText as r } from "./utils/utils.js";
import i from "./compositionAPI/CheckAPI.js";
import a from "./compositionAPI/ExpandAPI.js";
import o from "./compositionAPI/FilterAPI.js";
import s from "./compositionAPI/FocusAPI.js";
import c from "./compositionAPI/KeyboardAPI.js";
import ee from "./compositionAPI/LoadAPI.js";
import l from "./compositionAPI/NodesAPI.js";
import u from "./compositionAPI/VirtualAPI.js";
import { getTranslatedText as d } from "../ATranslation/compositionAPI/UtilsAPI.js";
import { getVirtualProps as f } from "../compositionAPI/VirtualListAPI.js";
import { ChevronRight as p } from "./utils/icons.js";
import { getPropDefault as m } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as h, renderSkeleton as g } from "../ASkeleton/utils/renderSkeleton.js";
import { computed as _, h as v, onMounted as y, toRef as b, watch as x } from "vue";
import { isNumber as S, uniqueId as C } from "lodash-es";
// src/ATree/ATree.js
var w = {
	name: "ATree",
	props: {
		ariaLabel: {
			type: String,
			required: !1,
			default: void 0
		},
		ariaLabelledby: {
			type: String,
			required: !1,
			default: void 0
		},
		data: {
			type: Array,
			required: !1,
			default: () => []
		},
		defaultExpandLevel: {
			type: Number,
			required: !1,
			default: 0
		},
		emptyText: {
			type: String,
			required: !1,
			default: "_A_TREE_EMPTY_"
		},
		expanded: {
			type: Array,
			required: !1,
			default: void 0
		},
		filterMethod: {
			type: Function,
			required: !1,
			default: void 0
		},
		id: {
			type: String,
			required: !1,
			default: () => C("a_tree_")
		},
		indent: {
			type: [Number, String],
			required: !1,
			default: void 0
		},
		isAccordion: {
			type: Boolean,
			required: !1
		},
		isCheckbox: {
			type: Boolean,
			required: !1
		},
		isCheckOnClickNode: {
			type: Boolean,
			required: !1
		},
		isCheckStrictly: {
			type: Boolean,
			required: !1
		},
		isExpandAll: {
			type: Boolean,
			required: !1
		},
		isExpandOnClickNode: {
			type: Boolean,
			required: !1,
			default: !0
		},
		isSelectable: {
			type: Boolean,
			required: !1,
			default: !0
		},
		json: {
			required: !1,
			default: void 0
		},
		keyChildren: {
			type: [String, Function],
			required: !1,
			default: "children"
		},
		keyDisabled: {
			type: [String, Function],
			required: !1,
			default: "disabled"
		},
		keyId: {
			type: [String, Function],
			required: !1,
			default: "id"
		},
		keyIsLeaf: {
			type: [String, Function],
			required: !1,
			default: "isLeaf"
		},
		keyLabel: {
			type: [String, Function],
			required: !1,
			default: "label"
		},
		load: {
			type: Function,
			required: !1,
			default: void 0
		},
		modelValue: {
			type: Array,
			required: !1,
			default: void 0
		},
		searchModel: {
			type: String,
			required: !1,
			default: ""
		},
		loading: {
			type: Boolean,
			required: !1
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => m({
				componentName: "ATree",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		selected: {
			type: [String, Number],
			required: !1,
			default: void 0
		},
		...f({ componentName: "ATree" }),
		virtualHeight: {
			type: [Number, String],
			required: !1,
			default: () => m({
				componentName: "ATree",
				propName: "virtualHeight"
			})
		}
	},
	emits: [
		"check",
		"collapse",
		"expand",
		"load-error",
		"node-click",
		"update:expanded",
		"update:modelValue",
		"update:selected"
	],
	setup(e, { emit: t, expose: n }) {
		let r = b(e, "ariaLabel"), f = b(e, "indent"), p = b(e, "isExpandOnClickNode"), m = b(e, "isCheckOnClickNode"), h = b(e, "isCheckbox"), g = b(e, "isSelectable"), { getAncestors: v, getDescendants: C, getNode: w, isJson: T, loadedChildren: E, nodesByKey: D, rootNodes: O } = l(e), { countMatched: k, isFiltering: A, isNodeMatched: te, isNodeVisible: j, searchModelLocal: ne } = o(e, {
			isJson: T,
			nodesByKey: D
		}), { collapseAll: re, collapseNode: ie, expandAll: ae, expandNode: M, expandToKey: N, initExpanded: P, isNodeExpanded: F } = a(e, {
			emit: t,
			getNode: w,
			isFiltering: A,
			isNodeVisible: j,
			nodesByKey: D,
			rootNodes: O
		}), { checkNode: I, getCheckedItems: L, getCheckedState: R, getHalfCheckedKeys: z, setCheckedKeys: B } = i(e, {
			emit: t,
			getAncestors: v,
			getDescendants: C,
			getNode: w,
			nodesByKey: D
		}), { loadChildren: V, loadingKeys: H } = ee(e, {
			emit: t,
			loadedChildren: E
		}), U = () => !1, { focusNode: W, onFocusNode: G, setElement: K, tabbableKey: q, visibleNodes: J } = s(e, {
			isNodeExpanded: F,
			isNodeVisible: j,
			rootNodes: O,
			scrollToKey: (e) => U(e)
		}), { isVirtualActive: oe, onFocusinVirtual: se, onFocusoutVirtual: ce, scrollToKeyVirtual: le, virtualEntries: ue, virtualItemSizeLocal: de, virtualListRef: fe, virtualScrollRef: pe, virtualStyleScroll: me, virtualTotalHeight: he } = u(e, {
			tabbableKey: q,
			visibleNodes: J
		});
		U = le;
		let Y = async ({ node: e, $event: t }) => {
			e.isLazy && !e.isLoaded && (!await V({ node: e }) || (e = w(e.key) || e, e.isLeaf)) || M({
				node: e,
				$event: t
			});
		}, X = ({ node: e, $event: t }) => {
			ie({
				node: e,
				$event: t
			});
		}, Z = ({ node: e, $event: t }) => {
			F(e) ? X({
				node: e,
				$event: t
			}) : Y({
				node: e,
				$event: t
			});
		}, Q = ({ node: e, $event: n }) => {
			g.value && !e.disabled && (t("update:selected", e.key), t("node-click", {
				item: e.item,
				key: e.key,
				$event: n
			}));
		}, { onKeydown: ge } = c(e, {
			checkNode: I,
			closeNode: X,
			focusNode: W,
			isNodeExpanded: F,
			openNode: Y,
			rootNodes: O,
			selectNode: Q,
			visibleNodes: J
		}), $ = ({ node: e, $event: t }) => {
			W({ key: e.key }), Q({
				node: e,
				$event: t
			}), h.value && m.value && I({
				node: e,
				$event: t
			}), !e.isLeaf && p.value && Z({
				node: e,
				$event: t
			});
		}, _e = ({ node: e, $event: t }) => {
			t.stopPropagation(), W({ key: e.key }), Z({
				node: e,
				$event: t
			});
		}, ve = ({ node: e, $event: t }) => {
			t.stopPropagation(), W({ key: e.key }), I({
				node: e,
				$event: t
			});
		}, ye = _(() => {
			if (f.value !== void 0) return { "--a_tree_indent": S(f.value) ? `${f.value}px` : f.value };
		}), be = _(() => r.value ? d({ placeholder: r.value }) : void 0), xe = _(() => A.value ? d({
			placeholder: "_A_TREE_FOUND_{{count}}_",
			extra: { count: k.value }
		}) : "");
		return y(P), x(D, (e, t) => {
			t && e.size !== 0 && t.size !== 0 || P();
		}), n({
			checkNode: ({ key: e, checked: t }) => I({
				node: w(e),
				checked: t
			}),
			collapseAll: re,
			expandAll: ae,
			expandToKey: N,
			focus: ({ key: e } = {}) => W({ key: e ?? q.value }),
			getCheckedItems: L,
			getHalfCheckedKeys: z,
			getNode: (e) => w(e)?.item,
			setCheckedKeys: B,
			setSelected: (e) => {
				e !== void 0 && N(e), t("update:selected", e);
			}
		}), {
			ariaLabelTranslated: be,
			getCheckedState: R,
			isFiltering: A,
			isJson: T,
			isNodeExpanded: F,
			isNodeMatched: te,
			isVirtualActive: oe,
			isNodeVisible: j,
			loadingKeys: H,
			onClickCheckbox: ve,
			onFocusinVirtual: se,
			onFocusoutVirtual: ce,
			onClickNode: $,
			onClickToggle: _e,
			onFocusNode: G,
			onKeydown: ge,
			rootNodes: O,
			searchModelLocal: ne,
			setElement: K,
			statusText: xe,
			tabbableKey: q,
			treeStyle: ye,
			virtualEntries: ue,
			virtualItemSizeLocal: de,
			virtualListRef: fe,
			virtualScrollRef: pe,
			virtualStyleScroll: me,
			virtualTotalHeight: he,
			visibleNodes: J
		};
	},
	methods: {
		renderText(e) {
			return this.isFiltering ? n({
				text: e,
				searchModel: this.searchModelLocal
			}).map((e) => e.isMatch ? v("mark", { class: "a_tree__mark" }, e.text) : e.text) : String(e);
		},
		renderLabel(e) {
			if (this.isJson) {
				let t = e.item;
				return v("span", { class: "a_tree__label a_tree__json" }, [
					v("span", { class: "a_tree__json_key" }, this.renderText(e.label)),
					v("span", { class: "a_tree__json_colon" }, ":"),
					" ",
					v("span", { class: ["a_tree__json_value", `a_tree__json_value_${t.jsonType}`] }, e.children ? r(t) : this.renderText(r(t)))
				]);
			}
			return v("span", { class: "a_tree__label" }, this.renderText(e.label));
		},
		renderNode(t, n) {
			if (!this.isNodeVisible(t)) return null;
			let r = !!n, i = this.isNodeExpanded(t), a = this.loadingKeys.has(t.key), o = this.isCheckbox ? this.getCheckedState(t) : void 0, s = this.isSelectable && this.selected === t.key, c = i && !r ? (t.children || []).filter(this.isNodeVisible) : [];
			return v("li", {
				key: t.key,
				ref: (e) => this.setElement({
					key: t.key,
					element: e
				}),
				class: ["a_tree__item", {
					a_tree__item_selected: s,
					a_tree__item_disabled: t.disabled,
					a_tree__item_matched: this.isNodeMatched(t),
					a_tree__item_virtual: r
				}],
				style: r ? {
					top: `${n.top}px`,
					height: `${this.virtualItemSizeLocal}px`
				} : void 0,
				"data-virtual-index": r ? n.index : void 0,
				role: "treeitem",
				"aria-labelledby": `${this.id}_node_${t.uid}`,
				"aria-level": t.level,
				"aria-setsize": t.setSize,
				"aria-posinset": t.index + 1,
				"aria-expanded": t.isLeaf ? void 0 : i ? "true" : "false",
				"aria-selected": this.isSelectable ? s ? "true" : "false" : void 0,
				"aria-checked": o,
				"aria-disabled": t.disabled ? "true" : void 0,
				"aria-busy": a ? "true" : void 0,
				tabindex: this.tabbableKey === t.key ? 0 : -1,
				onKeydown: (e) => this.onKeydown({
					$event: e,
					node: t
				}),
				onFocus: (e) => {
					e.target === e.currentTarget && this.onFocusNode({ node: t });
				}
			}, [
				v("div", {
					id: `${this.id}_node_${t.uid}`,
					class: "a_tree__node",
					style: { "--a_tree_level": t.level - 1 },
					onClick: (e) => this.onClickNode({
						node: t,
						$event: e
					})
				}, [
					t.isLeaf ? v("span", {
						class: "a_tree__toggle a_tree__toggle_empty",
						"aria-hidden": "true"
					}) : v("span", {
						class: ["a_tree__toggle", { a_tree__toggle_expanded: i }],
						"aria-hidden": "true",
						onClick: (e) => this.onClickToggle({
							node: t,
							$event: e
						})
					}, [a ? v("span", { class: "a_spinner a_spinner_small a_tree__spinner" }) : v(e, {
						icon: p,
						class: "a_tree__toggle_icon"
					})]),
					this.isCheckbox && v("span", {
						class: ["a_tree__checkbox", `a_tree__checkbox_${o}`],
						"aria-hidden": "true",
						onClick: (e) => this.onClickCheckbox({
							node: t,
							$event: e
						})
					}),
					this.$slots.node ? this.$slots.node({
						item: t.item,
						key: t.key,
						label: t.label,
						level: t.level,
						isExpanded: i,
						isLeaf: t.isLeaf,
						checked: o,
						isSelected: s,
						searchModel: this.searchModelLocal
					}) : this.renderLabel(t)
				]),
				c.length > 0 && v("ul", {
					class: "a_tree__group",
					role: "group"
				}, c.map((e) => this.renderNode(e))),
				a && !r && h(this.skeleton) && v("ul", {
					class: "a_tree__group",
					role: "none"
				}, [v("li", {
					class: "a_tree__item",
					role: "none",
					style: { "--a_tree_level": t.level }
				}, [g(this.skeleton, {
					title: !1,
					rows: 2
				})])])
			]);
		}
	},
	render() {
		let e = this.visibleNodes.length > 0;
		return v("div", {
			class: "a_tree_wrapper",
			style: this.treeStyle
		}, [this.loading && h(this.skeleton) ? g(this.skeleton, {
			title: !1,
			rows: 5
		}) : e ? (() => {
			let e = {
				id: this.id,
				class: ["a_tree", {
					a_tree_checkbox: this.isCheckbox,
					a_tree_json: this.isJson,
					a_tree_virtual: this.isVirtualActive
				}],
				role: "tree",
				"aria-label": this.ariaLabelTranslated,
				"aria-labelledby": this.ariaLabelledby
			};
			if (!this.isVirtualActive) return v("ul", e, this.rootNodes.map((e) => this.renderNode(e)));
			let t = v("ul", {
				...e,
				ref: "virtualListRef",
				style: { height: `${this.virtualTotalHeight}px` },
				onFocusin: this.onFocusinVirtual,
				onFocusout: this.onFocusoutVirtual
			}, this.virtualEntries.map(({ node: e, index: t, top: n }) => this.renderNode(e, {
				index: t,
				top: n
			})));
			return this.virtualStyleScroll ? v("div", {
				ref: "virtualScrollRef",
				class: "a_tree__virtual_scroll",
				style: this.virtualStyleScroll
			}, [t]) : t;
		})() : v("div", { class: "a_tree__empty" }, this.$slots.empty ? this.$slots.empty() : [v(t, {
			tag: "span",
			text: this.isFiltering ? "_A_TREE_NOTHING_FOUND_" : this.emptyText
		})]), v("span", {
			class: "a_sr_only",
			"aria-live": "polite"
		}, this.statusText)]);
	}
};
export { w as default };
