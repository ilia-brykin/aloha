import e from "../AIcon/AIcon.js";
import { getTranslatedText as t } from "../ATranslation/compositionAPI/UtilsAPI.js";
import n from "../ATranslation/ATranslation.js";
import { getPropDefault as r } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as i, renderSkeleton as a } from "../ASkeleton/utils/renderSkeleton.js";
import { getHighlightParts as o, getJsonValueText as s } from "./utils/utils.js";
import c from "./compositionAPI/CheckAPI.js";
import ee from "./compositionAPI/ExpandAPI.js";
import l from "./compositionAPI/FilterAPI.js";
import u from "./compositionAPI/FocusAPI.js";
import te from "./compositionAPI/KeyboardAPI.js";
import d from "./compositionAPI/LoadAPI.js";
import f from "./compositionAPI/NodesAPI.js";
import { ChevronRight as p } from "./utils/icons.js";
import { computed as m, h, onMounted as g, toRef as _, watch as v } from "vue";
import { isNumber as y, uniqueId as b } from "lodash-es";
//#region src/ATree/ATree.js
var x = {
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
			default: () => b("a_tree_")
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
		let i = _(e, "ariaLabel"), a = _(e, "indent"), o = _(e, "isExpandOnClickNode"), s = _(e, "isCheckOnClickNode"), p = _(e, "isCheckbox"), h = _(e, "isSelectable"), { getAncestors: b, getDescendants: x, getNode: S, isJson: C, loadedChildren: w, nodesByKey: T, rootNodes: E } = f(e), { countMatched: D, isFiltering: O, isNodeMatched: ne, isNodeVisible: k, searchModelLocal: A } = l(e, {
			isJson: C,
			nodesByKey: T
		}), { collapseAll: j, collapseNode: M, expandAll: N, expandNode: P, expandToKey: F, initExpanded: I, isNodeExpanded: L } = ee(e, {
			emit: n,
			getNode: S,
			isFiltering: O,
			isNodeVisible: k,
			nodesByKey: T,
			rootNodes: E
		}), { checkNode: R, getCheckedItems: z, getCheckedState: B, getHalfCheckedKeys: V, setCheckedKeys: H } = c(e, {
			emit: n,
			getAncestors: b,
			getDescendants: x,
			getNode: S,
			nodesByKey: T
		}), { loadChildren: U, loadingKeys: W } = d(e, {
			emit: n,
			loadedChildren: w
		}), { focusNode: G, onFocusNode: K, setElement: q, tabbableKey: J, visibleNodes: Y } = u(e, {
			isNodeExpanded: L,
			isNodeVisible: k,
			rootNodes: E
		}), X = async ({ node: e, $event: t }) => {
			e.isLazy && !e.isLoaded && (!await U({ node: e }) || (e = S(e.key) || e, e.isLeaf)) || P({
				node: e,
				$event: t
			});
		}, Z = ({ node: e, $event: t }) => {
			M({
				node: e,
				$event: t
			});
		}, Q = ({ node: e, $event: t }) => {
			L(e) ? Z({
				node: e,
				$event: t
			}) : X({
				node: e,
				$event: t
			});
		}, $ = ({ node: e, $event: t }) => {
			h.value && !e.disabled && (n("update:selected", e.key), n("node-click", {
				item: e.item,
				key: e.key,
				$event: t
			}));
		}, { onKeydown: re } = te(e, {
			checkNode: R,
			closeNode: Z,
			focusNode: G,
			isNodeExpanded: L,
			openNode: X,
			rootNodes: E,
			selectNode: $,
			visibleNodes: Y
		}), ie = ({ node: e, $event: t }) => {
			G({ key: e.key }), $({
				node: e,
				$event: t
			}), p.value && s.value && R({
				node: e,
				$event: t
			}), !e.isLeaf && o.value && Q({
				node: e,
				$event: t
			});
		}, ae = ({ node: e, $event: t }) => {
			t.stopPropagation(), G({ key: e.key }), Q({
				node: e,
				$event: t
			});
		}, oe = ({ node: e, $event: t }) => {
			t.stopPropagation(), G({ key: e.key }), R({
				node: e,
				$event: t
			});
		}, se = m(() => {
			if (a.value !== void 0) return { "--a_tree_indent": y(a.value) ? `${a.value}px` : a.value };
		}), ce = m(() => i.value ? t({ placeholder: i.value }) : void 0), le = m(() => O.value ? t({
			placeholder: "_A_TREE_FOUND_{{count}}_",
			extra: { count: D.value }
		}) : "");
		return g(I), v(T, (e, t) => {
			(!t || e.size === 0 || t.size === 0) && I();
		}), r({
			checkNode: ({ key: e, checked: t }) => R({
				node: S(e),
				checked: t
			}),
			collapseAll: j,
			expandAll: N,
			expandToKey: F,
			focus: ({ key: e } = {}) => G({ key: e ?? J.value }),
			getCheckedItems: z,
			getHalfCheckedKeys: V,
			getNode: (e) => S(e)?.item,
			setCheckedKeys: H,
			setSelected: (e) => {
				e !== void 0 && F(e), n("update:selected", e);
			}
		}), {
			ariaLabelTranslated: ce,
			getCheckedState: B,
			isFiltering: O,
			isJson: C,
			isNodeExpanded: L,
			isNodeMatched: ne,
			isNodeVisible: k,
			loadingKeys: W,
			onClickCheckbox: oe,
			onClickNode: ie,
			onClickToggle: ae,
			onFocusNode: K,
			onKeydown: re,
			rootNodes: E,
			searchModelLocal: A,
			setElement: q,
			statusText: le,
			tabbableKey: J,
			treeStyle: se,
			visibleNodes: Y
		};
	},
	methods: {
		renderText(e) {
			return this.isFiltering ? o({
				text: e,
				searchModel: this.searchModelLocal
			}).map((e) => e.isMatch ? h("mark", { class: "a_tree__mark" }, e.text) : e.text) : String(e);
		},
		renderLabel(e) {
			if (this.isJson) {
				let t = e.item;
				return h("span", { class: "a_tree__label a_tree__json" }, [
					h("span", { class: "a_tree__json_key" }, this.renderText(e.label)),
					h("span", { class: "a_tree__json_colon" }, ":"),
					" ",
					h("span", { class: ["a_tree__json_value", `a_tree__json_value_${t.jsonType}`] }, e.children ? s(t) : this.renderText(s(t)))
				]);
			}
			return h("span", { class: "a_tree__label" }, this.renderText(e.label));
		},
		renderNode(t) {
			if (!this.isNodeVisible(t)) return null;
			let n = this.isNodeExpanded(t), r = this.loadingKeys.has(t.key), o = this.isCheckbox ? this.getCheckedState(t) : void 0, s = this.isSelectable && this.selected === t.key, c = n ? (t.children || []).filter(this.isNodeVisible) : [];
			return h("li", {
				key: t.key,
				ref: (e) => this.setElement({
					key: t.key,
					element: e
				}),
				class: ["a_tree__item", {
					a_tree__item_selected: s,
					a_tree__item_disabled: t.disabled,
					a_tree__item_matched: this.isNodeMatched(t)
				}],
				role: "treeitem",
				"aria-labelledby": `${this.id}_node_${t.uid}`,
				"aria-level": t.level,
				"aria-setsize": t.setSize,
				"aria-posinset": t.index + 1,
				"aria-expanded": t.isLeaf ? void 0 : n ? "true" : "false",
				"aria-selected": this.isSelectable ? s ? "true" : "false" : void 0,
				"aria-checked": o,
				"aria-disabled": t.disabled ? "true" : void 0,
				"aria-busy": r ? "true" : void 0,
				tabindex: this.tabbableKey === t.key ? 0 : -1,
				onKeydown: (e) => this.onKeydown({
					$event: e,
					node: t
				}),
				onFocus: (e) => {
					e.target === e.currentTarget && this.onFocusNode({ node: t });
				}
			}, [
				h("div", {
					id: `${this.id}_node_${t.uid}`,
					class: "a_tree__node",
					style: { "--a_tree_level": t.level - 1 },
					onClick: (e) => this.onClickNode({
						node: t,
						$event: e
					})
				}, [
					t.isLeaf ? h("span", {
						class: "a_tree__toggle a_tree__toggle_empty",
						"aria-hidden": "true"
					}) : h("span", {
						class: ["a_tree__toggle", { a_tree__toggle_expanded: n }],
						"aria-hidden": "true",
						onClick: (e) => this.onClickToggle({
							node: t,
							$event: e
						})
					}, [r ? h("span", { class: "a_spinner a_spinner_small a_tree__spinner" }) : h(e, {
						icon: p,
						class: "a_tree__toggle_icon"
					})]),
					this.isCheckbox && h("span", {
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
						isExpanded: n,
						isLeaf: t.isLeaf,
						checked: o,
						isSelected: s,
						searchModel: this.searchModelLocal
					}) : this.renderLabel(t)
				]),
				c.length > 0 && h("ul", {
					class: "a_tree__group",
					role: "group"
				}, c.map((e) => this.renderNode(e))),
				r && i(this.skeleton) && h("ul", {
					class: "a_tree__group",
					role: "none"
				}, [h("li", {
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
		return h("div", {
			class: "a_tree_wrapper",
			style: this.treeStyle
		}, [this.loading && i(this.skeleton) ? a(this.skeleton, {
			title: !1,
			rows: 5
		}) : e ? h("ul", {
			id: this.id,
			class: ["a_tree", {
				a_tree_checkbox: this.isCheckbox,
				a_tree_json: this.isJson
			}],
			role: "tree",
			"aria-label": this.ariaLabelTranslated,
			"aria-labelledby": this.ariaLabelledby
		}, this.rootNodes.map((e) => this.renderNode(e))) : h("div", { class: "a_tree__empty" }, this.$slots.empty ? this.$slots.empty() : [h(n, {
			tag: "span",
			text: this.isFiltering ? "_A_TREE_NOTHING_FOUND_" : this.emptyText
		})]), h("span", {
			class: "a_sr_only",
			"aria-live": "polite"
		}, this.statusText)]);
	}
};
//#endregion
export { x as default };
