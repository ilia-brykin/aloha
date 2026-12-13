import { getRowId as e } from "../utils/ids.js";
import t from "../AJsonEditorRow/AJsonEditorRow.js";
import { computed as n, h as r, inject as i, nextTick as a, onMounted as o, ref as s } from "vue";
//#region src/ui/AJsonEditor/AJsonEditorTree/AJsonEditorTree.js
var c = {
	name: "AJsonEditorTree",
	props: { labelId: {
		type: String,
		required: !1,
		default: void 0
	} },
	setup() {
		let t = i("aJsonEditor"), r = s(void 0), c = s(0), l = s(600), u = t.rows, d = n(() => u.value.length > t.props.virtualThreshold), f = n(() => new Map(u.value.map((e, t) => [e.pointer, t]))), p = n(() => {
			if (!d.value) return {
				start: 0,
				end: u.value.length
			};
			let e = t.props.rowHeight, n = Math.max(0, Math.floor(c.value / e) - 10);
			return {
				start: n,
				end: Math.min(u.value.length, n + Math.ceil(l.value / e) + 20)
			};
		}), m = n(() => f.value.get(t.activePointer.value) ?? 0);
		t.registerTreeFocus((n) => {
			let i = f.value.get(n);
			if (i === void 0) return;
			let o = r.value;
			if (d.value && o) {
				let e = i * t.props.rowHeight;
				(e < o.scrollTop || e + t.props.rowHeight > o.scrollTop + l.value) && (o.scrollTop = Math.max(0, e - l.value / 2), c.value = o.scrollTop);
			}
			a(() => {
				let r = globalThis.document.getElementById(e(t.htmlIdLocal.value, n));
				r?.focus({ preventScroll: d.value }), d.value || r?.scrollIntoView?.({ block: "nearest" });
			});
		}), o(() => {
			l.value = r.value?.clientHeight || 600;
		});
		let h = (e) => {
			c.value = e.target.scrollTop;
		}, g = (e) => {
			let n = u.value[Math.max(0, Math.min(e, u.value.length - 1))];
			n && t.setActive(n.pointer, { focus: !0 });
		}, _ = (n) => {
			a(() => {
				globalThis.document.getElementById(e(t.htmlIdLocal.value, n))?.querySelector(".a_json_editor__actions_button")?.click();
			});
		}, v = (e) => {
			e.isContainer && t.canAddInside(e.tokens) ? t.add(e.tokens, { position: "end" }) : t.canAddSibling(e.tokens) && t.add(e.tokens, { position: "after" });
		}, y = (e) => {
			let n = u.value[m.value];
			if (!n || e.target.getAttribute("role") !== "row") return;
			let r = m.value, i = e.ctrlKey || e.metaKey, a = e.key, o = n.tokens, s = (t) => {
				e.preventDefault(), e.stopPropagation(), t();
			};
			if (n.isMore && (a === "Enter" || a === " ")) {
				s(() => t.showMore(n.parentPointer));
				return;
			}
			if (e.shiftKey && !e.altKey && (a === "ArrowUp" || a === "ArrowDown")) {
				s(() => {
					let e = u.value[Math.max(0, Math.min(r + (a === "ArrowUp" ? -1 : 1), u.value.length - 1))];
					e && !e.isMore && (t.selectionAnchor.value === null && (t.selectionAnchor.value = n.pointer), t.setActive(e.pointer, { focus: !0 }), t.selectRange(e.pointer));
				});
				return;
			}
			if (a === " " && !i) {
				s(() => t.toggleSelected(n.pointer));
				return;
			}
			if (i && a.toLowerCase() === "a") {
				s(() => t.selectAll());
				return;
			}
			if (e.altKey && (a === "ArrowUp" || a === "ArrowDown")) {
				s(() => t.move(o, a === "ArrowUp" ? -1 : 1));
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
					n.isContainer && !n.isExpanded ? t.toggleNode(n.pointer, { expandOnly: !0 }) : n.isContainer && n.childCount && g(r + 1);
				},
				ArrowLeft: () => {
					n.isContainer && n.isExpanded && n.pointer !== "" ? t.toggleNode(n.pointer, { collapseOnly: !0 }) : n.parentPointer !== null && t.setActive(n.parentPointer, { focus: !0 });
				},
				"*": () => {
					u.value.filter((e) => e.parentPointer === n.parentPointer && e.isContainer && !e.isExpanded).forEach((e) => t.toggleNode(e.pointer, { expandOnly: !0 }));
				},
				Enter: () => {
					n.isContainer ? t.toggleNode(n.pointer) : t.canEditValue(o) && t.startEdit(n.pointer, n.type === "null" ? "type" : "value");
				},
				F2: () => {
					e.shiftKey && t.canRename(o) ? t.startEdit(n.pointer, "key") : e.altKey && t.canChangeType(o) ? t.startEdit(n.pointer, "type") : !e.shiftKey && !e.altKey && !n.isContainer && t.canEditValue(o) && t.startEdit(n.pointer, n.type === "null" ? "type" : "value");
				},
				Insert: () => v(n),
				Delete: () => t.remove(o),
				ContextMenu: () => _(n.pointer)
			};
			if (i && a === "Enter") s(() => v(n));
			else if (e.shiftKey && a === "F10") s(() => _(n.pointer));
			else if (i && !e.shiftKey) {
				let e = {
					c: () => t.copyNode(o),
					x: () => t.cutNode(o),
					v: () => t.paste(o),
					d: () => t.duplicate(o)
				};
				e[a.toLowerCase()] && s(e[a.toLowerCase()]);
			} else c[a] && s(c[a]);
		}, b = s(null), x = s(null);
		return {
			API: t,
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
			onDrop: (e, n) => {
				n.preventDefault(), b.value !== null && t.moveBefore(t.tokensOf(b.value), e.tokens), b.value = null, x.value = null;
			},
			onKeydown: y,
			onScroll: h,
			range: p,
			rows: u,
			scrollRef: r
		};
	},
	render() {
		let e = this.API.props, n = this.rows, { start: i, end: a } = this.range, o = n.slice(i, a), s = n[this.activeIndex], c = this.activeIndex >= i && this.activeIndex < a, l = e.rowHeight, u = (e, n) => r(t, {
			key: e.pointer,
			row: e,
			rowIndex: n + 1,
			isDragged: this.dragPointer === e.pointer,
			isDropTarget: this.dropPointer === e.pointer,
			onDragStart: this.onDragStart,
			onDragOver: this.onDragOver,
			onDrop: this.onDrop,
			onDragEnd: this.onDragEnd
		});
		return this.API.document.value === void 0 ? r("div", { class: "a_json_editor__empty" }, this.API.slots.empty ? this.API.slots.empty() : this.API.translate("_A_JSON_EDITOR_EMPTY_")) : r("div", {
			ref: "scrollRef",
			class: ["a_json_editor__scroll", { a_json_editor__scroll_guides: e.showGuides }],
			style: {
				height: e.height,
				maxHeight: e.height ? void 0 : e.maxHeight
			},
			onScroll: this.onScroll
		}, [r("div", {
			id: `${this.API.htmlIdLocal.value}_tree`,
			class: ["a_json_editor__tree", { a_json_editor__tree_types: e.showTypes }],
			role: "treegrid",
			"aria-labelledby": this.labelId,
			"aria-describedby": `${this.API.htmlIdLocal.value}_keyboard_hint`,
			"aria-readonly": this.API.isReadonlyAll.value ? "true" : void 0,
			"aria-multiselectable": e.selectable ? "true" : void 0,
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
//#endregion
export { c as default };
