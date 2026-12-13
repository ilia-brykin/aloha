import e from "../AIcon/AIcon.js";
import { getTranslatedText as t } from "../ATranslation/compositionAPI/UtilsAPI.js";
import n from "../ATranslation/ATranslation.js";
import { getPropDefault as r } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as i, renderSkeleton as a } from "../ASkeleton/utils/renderSkeleton.js";
import { getVirtualProps as o } from "../compositionAPI/VirtualListAPI.js";
import { getHighlightParts as s, getJsonValueText as c } from "./utils/utils.js";
import l from "./compositionAPI/CheckAPI.js";
import u from "./compositionAPI/ExpandAPI.js";
import d from "./compositionAPI/FilterAPI.js";
import f from "./compositionAPI/FocusAPI.js";
import p from "./compositionAPI/KeyboardAPI.js";
import ee from "./compositionAPI/LoadAPI.js";
import m from "./compositionAPI/NodesAPI.js";
import h from "./compositionAPI/VirtualAPI.js";
import { ChevronRight as g } from "./utils/icons.js";
import { computed as _, h as v, onMounted as te, toRef as y, watch as b } from "vue";
import { isNumber as x, uniqueId as S } from "lodash-es";
//#region src/ATree/ATree.js
var C = {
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
			default: () => S("a_tree_")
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
			default: () => r({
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
		...o({ componentName: "ATree" }),
		virtualHeight: {
			type: [Number, String],
			required: !1,
			default: () => r({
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
	setup(e, { emit: n, expose: r }) {
		let i = y(e, "ariaLabel"), a = y(e, "indent"), o = y(e, "isExpandOnClickNode"), s = y(e, "isCheckOnClickNode"), c = y(e, "isCheckbox"), g = y(e, "isSelectable"), { getAncestors: v, getDescendants: S, getNode: C, isJson: w, loadedChildren: T, nodesByKey: E, rootNodes: D } = m(e), { countMatched: ne, isFiltering: O, isNodeMatched: re, isNodeVisible: k, searchModelLocal: ie } = d(e, {
			isJson: w,
			nodesByKey: E
		}), { collapseAll: ae, collapseNode: A, expandAll: j, expandNode: M, expandToKey: N, initExpanded: P, isNodeExpanded: F } = u(e, {
			emit: n,
			getNode: C,
			isFiltering: O,
			isNodeVisible: k,
			nodesByKey: E,
			rootNodes: D
		}), { checkNode: I, getCheckedItems: L, getCheckedState: R, getHalfCheckedKeys: z, setCheckedKeys: B } = l(e, {
			emit: n,
			getAncestors: v,
			getDescendants: S,
			getNode: C,
			nodesByKey: E
		}), { loadChildren: V, loadingKeys: H } = ee(e, {
			emit: n,
			loadedChildren: T
		}), U = () => !1, { focusNode: W, onFocusNode: G, setElement: K, tabbableKey: q, visibleNodes: J } = f(e, {
			isNodeExpanded: F,
			isNodeVisible: k,
			rootNodes: D,
			scrollToKey: (e) => U(e)
		}), { isVirtualActive: oe, onFocusinVirtual: se, onFocusoutVirtual: ce, scrollToKeyVirtual: le, virtualEntries: ue, virtualItemSizeLocal: de, virtualListRef: fe, virtualScrollRef: pe, virtualStyleScroll: me, virtualTotalHeight: he } = h(e, {
			tabbableKey: q,
			visibleNodes: J
		});
		U = le;
		let Y = async ({ node: e, $event: t }) => {
			e.isLazy && !e.isLoaded && (!await V({ node: e }) || (e = C(e.key) || e, e.isLeaf)) || M({
				node: e,
				$event: t
			});
		}, X = ({ node: e, $event: t }) => {
			A({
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
		}, Q = ({ node: e, $event: t }) => {
			g.value && !e.disabled && (n("update:selected", e.key), n("node-click", {
				item: e.item,
				key: e.key,
				$event: t
			}));
		}, { onKeydown: ge } = p(e, {
			checkNode: I,
			closeNode: X,
			focusNode: W,
			isNodeExpanded: F,
			openNode: Y,
			rootNodes: D,
			selectNode: Q,
			visibleNodes: J
		}), $ = ({ node: e, $event: t }) => {
			W({ key: e.key }), Q({
				node: e,
				$event: t
			}), c.value && s.value && I({
				node: e,
				$event: t
			}), !e.isLeaf && o.value && Z({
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
			if (a.value !== void 0) return { "--a_tree_indent": x(a.value) ? `${a.value}px` : a.value };
		}), be = _(() => i.value ? t({ placeholder: i.value }) : void 0), xe = _(() => O.value ? t({
			placeholder: "_A_TREE_FOUND_{{count}}_",
			extra: { count: ne.value }
		}) : "");
		return te(P), b(E, (e, t) => {
			(!t || e.size === 0 || t.size === 0) && P();
		}), r({
			checkNode: ({ key: e, checked: t }) => I({
				node: C(e),
				checked: t
			}),
			collapseAll: ae,
			expandAll: j,
			expandToKey: N,
			focus: ({ key: e } = {}) => W({ key: e ?? q.value }),
			getCheckedItems: L,
			getHalfCheckedKeys: z,
			getNode: (e) => C(e)?.item,
			setCheckedKeys: B,
			setSelected: (e) => {
				e !== void 0 && N(e), n("update:selected", e);
			}
		}), {
			ariaLabelTranslated: be,
			getCheckedState: R,
			isFiltering: O,
			isJson: w,
			isNodeExpanded: F,
			isNodeMatched: re,
			isVirtualActive: oe,
			isNodeVisible: k,
			loadingKeys: H,
			onClickCheckbox: ve,
			onFocusinVirtual: se,
			onFocusoutVirtual: ce,
			onClickNode: $,
			onClickToggle: _e,
			onFocusNode: G,
			onKeydown: ge,
			rootNodes: D,
			searchModelLocal: ie,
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
			return this.isFiltering ? s({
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
					v("span", { class: ["a_tree__json_value", `a_tree__json_value_${t.jsonType}`] }, e.children ? c(t) : this.renderText(c(t)))
				]);
			}
			return v("span", { class: "a_tree__label" }, this.renderText(e.label));
		},
		renderNode(t, n) {
			if (!this.isNodeVisible(t)) return null;
			let r = !!n, o = this.isNodeExpanded(t), s = this.loadingKeys.has(t.key), c = this.isCheckbox ? this.getCheckedState(t) : void 0, l = this.isSelectable && this.selected === t.key, u = o && !r ? (t.children || []).filter(this.isNodeVisible) : [];
			return v("li", {
				key: t.key,
				ref: (e) => this.setElement({
					key: t.key,
					element: e
				}),
				class: ["a_tree__item", {
					a_tree__item_selected: l,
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
				"aria-expanded": t.isLeaf ? void 0 : o ? "true" : "false",
				"aria-selected": this.isSelectable ? l ? "true" : "false" : void 0,
				"aria-checked": c,
				"aria-disabled": t.disabled ? "true" : void 0,
				"aria-busy": s ? "true" : void 0,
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
						class: ["a_tree__toggle", { a_tree__toggle_expanded: o }],
						"aria-hidden": "true",
						onClick: (e) => this.onClickToggle({
							node: t,
							$event: e
						})
					}, [s ? v("span", { class: "a_spinner a_spinner_small a_tree__spinner" }) : v(e, {
						icon: g,
						class: "a_tree__toggle_icon"
					})]),
					this.isCheckbox && v("span", {
						class: ["a_tree__checkbox", `a_tree__checkbox_${c}`],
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
						isExpanded: o,
						isLeaf: t.isLeaf,
						checked: c,
						isSelected: l,
						searchModel: this.searchModelLocal
					}) : this.renderLabel(t)
				]),
				u.length > 0 && v("ul", {
					class: "a_tree__group",
					role: "group"
				}, u.map((e) => this.renderNode(e))),
				s && !r && i(this.skeleton) && v("ul", {
					class: "a_tree__group",
					role: "none"
				}, [v("li", {
					class: "a_tree__item",
					role: "none",
					style: { "--a_tree_level": t.level }
				}, [a(this.skeleton, {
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
		}, [this.loading && i(this.skeleton) ? a(this.skeleton, {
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
		})() : v("div", { class: "a_tree__empty" }, this.$slots.empty ? this.$slots.empty() : [v(n, {
			tag: "span",
			text: this.isFiltering ? "_A_TREE_NOTHING_FOUND_" : this.emptyText
		})]), v("span", {
			class: "a_sr_only",
			"aria-live": "polite"
		}, this.statusText)]);
	}
};
//#endregion
export { C as default };
