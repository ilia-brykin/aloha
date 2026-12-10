import e from "../AJsonEditorRow/AJsonEditorRow.js";
import { getRowId as t } from "../utils/ids.js";
import { computed as n, h as r, inject as i, nextTick as a, onMounted as o, ref as s } from "vue";
// src/ui/AJsonEditor/AJsonEditorTree/AJsonEditorTree.js
var c = {
	name: "AJsonEditorTree",
	props: { labelId: {
		type: String,
		required: !1,
		default: void 0
	} },
	setup() {
		let e = i("aJsonEditor"), r = s(void 0), c = s(0), l = s(600), u = e.rows, d = n(() => u.value.length > e.props.virtualThreshold), f = n(() => new Map(u.value.map((e, t) => [e.pointer, t]))), p = n(() => {
			if (!d.value) return {
				start: 0,
				end: u.value.length
			};
			let t = e.props.rowHeight, n = Math.max(0, Math.floor(c.value / t) - 10);
			return {
				start: n,
				end: Math.min(u.value.length, n + Math.ceil(l.value / t) + 20)
			};
		}), m = n(() => f.value.get(e.activePointer.value) ?? 0);
		e.registerTreeFocus((n) => {
			let i = f.value.get(n);
			if (i === void 0) return;
			let o = r.value;
			if (d.value && o) {
				let t = i * e.props.rowHeight;
				(t < o.scrollTop || t + e.props.rowHeight > o.scrollTop + l.value) && (o.scrollTop = Math.max(0, t - l.value / 2), c.value = o.scrollTop);
			}
			a(() => {
				let r = globalThis.document.getElementById(t(e.htmlIdLocal.value, n));
				r?.focus({ preventScroll: d.value }), d.value || r?.scrollIntoView?.({ block: "nearest" });
			});
		}), o(() => {
			l.value = r.value?.clientHeight || 600;
		});
		let h = (e) => {
			c.value = e.target.scrollTop;
		}, g = (t) => {
			let n = u.value[Math.max(0, Math.min(t, u.value.length - 1))];
			n && e.setActive(n.pointer, { focus: !0 });
		}, _ = (n) => {
			a(() => {
				globalThis.document.getElementById(t(e.htmlIdLocal.value, n))?.querySelector(".a_json_editor__actions_button")?.click();
			});
		}, v = (t) => {
			t.isContainer && e.canAddInside(t.tokens) ? e.add(t.tokens, { position: "end" }) : e.canAddSibling(t.tokens) && e.add(t.tokens, { position: "after" });
		}, y = (t) => {
			let n = u.value[m.value];
			if (!n || t.target.getAttribute("role") !== "row") return;
			let r = m.value, i = t.ctrlKey || t.metaKey, a = t.key, o = n.tokens, s = (e) => {
				t.preventDefault(), t.stopPropagation(), e();
			};
			if (n.isMore && (a === "Enter" || a === " ")) {
				s(() => e.showMore(n.parentPointer));
				return;
			}
			if (t.shiftKey && !t.altKey && (a === "ArrowUp" || a === "ArrowDown")) {
				s(() => {
					let t = u.value[Math.max(0, Math.min(r + (a === "ArrowUp" ? -1 : 1), u.value.length - 1))];
					t && !t.isMore && (e.selectionAnchor.value === null && (e.selectionAnchor.value = n.pointer), e.setActive(t.pointer, { focus: !0 }), e.selectRange(t.pointer));
				});
				return;
			}
			if (a === " " && !i) {
				s(() => e.toggleSelected(n.pointer));
				return;
			}
			if (i && a.toLowerCase() === "a") {
				s(() => e.selectAll());
				return;
			}
			if (t.altKey && (a === "ArrowUp" || a === "ArrowDown")) {
				s(() => e.move(o, a === "ArrowUp" ? -1 : 1));
				return;
			}
			let c = {
				ArrowDown: () => g(r + 1),
				ArrowUp: () => g(r - 1),
				Home: () => g(0),
				End: () => g(u.value.length - 1),
				PageDown: () => g(r + 10),
				PageUp: () => g(r - 10),
				ArrowRight: () => {
					n.isContainer && !n.isExpanded ? e.toggleNode(n.pointer, { expandOnly: !0 }) : n.isContainer && n.childCount && g(r + 1);
				},
				ArrowLeft: () => {
					n.isContainer && n.isExpanded && n.pointer !== "" ? e.toggleNode(n.pointer, { collapseOnly: !0 }) : n.parentPointer !== null && e.setActive(n.parentPointer, { focus: !0 });
				},
				"*": () => {
					u.value.filter((e) => e.parentPointer === n.parentPointer && e.isContainer && !e.isExpanded).forEach((t) => e.toggleNode(t.pointer, { expandOnly: !0 }));
				},
				Enter: () => {
					n.isContainer ? e.toggleNode(n.pointer) : e.canEditValue(o) && e.startEdit(n.pointer, n.type === "null" ? "type" : "value");
				},
				F2: () => {
					t.shiftKey && e.canRename(o) ? e.startEdit(n.pointer, "key") : t.altKey && e.canChangeType(o) ? e.startEdit(n.pointer, "type") : !t.shiftKey && !t.altKey && !n.isContainer && e.canEditValue(o) && e.startEdit(n.pointer, n.type === "null" ? "type" : "value");
				},
				Insert: () => v(n),
				Delete: () => e.remove(o),
				ContextMenu: () => _(n.pointer)
			};
			if (i && a === "Enter") s(() => v(n));
			else if (t.shiftKey && a === "F10") s(() => _(n.pointer));
			else if (i && !t.shiftKey) {
				let t = {
					c: () => e.copyNode(o),
					x: () => e.cutNode(o),
					v: () => e.paste(o),
					d: () => e.duplicate(o)
				};
				t[a.toLowerCase()] && s(t[a.toLowerCase()]);
			} else c[a] && s(c[a]);
		}, b = s(null), x = s(null);
		return {
			API: e,
			activeIndex: m,
			dragPointer: b,
			dropPointer: x,
			isVirtual: d,
			onDragEnd: () => {
				b.value = null, x.value = null;
			},
			onDragOver: (e, t) => {
				b.value !== null && e.pointer !== b.value && !e.isMore && e.tokens.length && (t.preventDefault(), x.value = e.pointer);
			},
			onDragStart: (e, t) => {
				b.value = e.pointer, t.dataTransfer?.setData?.("text/plain", e.pointer), t.dataTransfer && (t.dataTransfer.effectAllowed = "move");
			},
			onDrop: (t, n) => {
				n.preventDefault(), b.value !== null && e.moveBefore(e.tokensOf(b.value), t.tokens), b.value = null, x.value = null;
			},
			onKeydown: y,
			onScroll: h,
			range: p,
			rows: u,
			scrollRef: r
		};
	},
	render() {
		let t = this.API.props, n = this.rows, { start: i, end: a } = this.range, o = n.slice(i, a), s = n[this.activeIndex], c = this.activeIndex >= i && this.activeIndex < a, l = t.rowHeight, u = (t, n) => r(e, {
			key: t.pointer,
			row: t,
			rowIndex: n + 1,
			isDragged: this.dragPointer === t.pointer,
			isDropTarget: this.dropPointer === t.pointer,
			onDragStart: this.onDragStart,
			onDragOver: this.onDragOver,
			onDrop: this.onDrop,
			onDragEnd: this.onDragEnd
		});
		return this.API.document.value === void 0 ? r("div", { class: "a_json_editor__empty" }, this.API.slots.empty ? this.API.slots.empty() : this.API.translate("_A_JSON_EDITOR_EMPTY_")) : r("div", {
			ref: "scrollRef",
			class: ["a_json_editor__scroll", { a_json_editor__scroll_guides: t.showGuides }],
			style: {
				height: t.height,
				maxHeight: t.height ? void 0 : t.maxHeight
			},
			onScroll: this.onScroll
		}, [r("div", {
			id: `${this.API.htmlIdLocal.value}_tree`,
			class: ["a_json_editor__tree", { a_json_editor__tree_types: t.showTypes }],
			role: "treegrid",
			"aria-labelledby": this.labelId,
			"aria-describedby": `${this.API.htmlIdLocal.value}_keyboard_hint`,
			"aria-readonly": this.API.isReadonlyAll.value ? "true" : void 0,
			"aria-multiselectable": t.selectable ? "true" : void 0,
			"aria-rowcount": this.isVirtual ? n.length : void 0,
			onKeydown: this.onKeydown
		}, [
			this.isVirtual && r("div", {
				"aria-hidden": "true",
				style: { height: `${i * l}px` }
			}),
			!c && s && this.activeIndex < i && u(s, this.activeIndex),
			...o.map((e, t) => u(e, i + t)),
			!c && s && this.activeIndex >= a && u(s, this.activeIndex),
			this.isVirtual && r("div", {
				"aria-hidden": "true",
				style: { height: `${(n.length - a) * l}px` }
			})
		])]);
	}
};
export { c as default };
