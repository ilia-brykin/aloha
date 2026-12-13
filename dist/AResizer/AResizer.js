import e from "../AIcon/AIcon.js";
import { h as t } from "vue";
//#region src/AResizer/AResizer.js
var n = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-three-dots\" viewBox=\"0 0 16 16\">\n  <path d=\"M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3\"/>\n</svg>", r = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" class=\"bi bi-three-dots-vertical\" viewBox=\"0 0 16 16\">\n  <path d=\"M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0\"/>\n</svg>", i = {
	name: "AResizer",
	props: {
		direction: {
			type: String,
			required: !0,
			validator: (e) => ["x", "y"].indexOf(e) !== -1
		},
		disabled: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"mousedown",
		"mousemove",
		"mouseoutDocument",
		"mouseup"
	],
	data() {
		return {
			clientHeight: 0,
			clientWidth: 0
		};
	},
	computed: {
		isDirectionX() {
			return this.direction === "x";
		},
		isDirectionY() {
			return this.direction === "y";
		},
		directionClass() {
			return `a_resizer_${this.direction}`;
		},
		directionIcon() {
			if (this.direction === "x") return r;
			if (this.direction === "y") return n;
		},
		cursor() {
			if (this.direction === "x") return "w-resize";
			if (this.direction === "y") return "s-resize";
		},
		bodyClass() {
			return `a_resizer_${this.direction}_active__body`;
		},
		attributesResizer() {
			let e = {
				class: [
					"a_resizer",
					this.directionClass,
					{ a_resizer_disabled: this.disabled }
				],
				"aria-hidden": !0
			};
			return this.disabled || (e.onMousedown = this.mousedown), e;
		}
	},
	unmounted() {
		this.removeMouseEventListeners(), this.removeClassFromBody();
	},
	methods: {
		mousedown(e) {
			this.addMouseEventListeners(), this.clientHeight = document.documentElement.clientHeight, this.clientWidth = document.documentElement.clientWidth, this.$emit("mousedown", {
				$event: e,
				clientHeight: this.clientHeight,
				clientWidth: this.clientWidth
			}), this.addClassToBody();
		},
		mousemove(e) {
			this.$emit("mousemove", {
				$event: e,
				clientX: e.clientX,
				clientY: e.clientY,
				clientHeight: this.clientHeight,
				clientWidth: this.clientWidth
			});
		},
		mouseup(e) {
			this.removeMouseEventListeners(), this.$emit("mouseup", {
				$event: e,
				clientHeight: this.clientHeight,
				clientWidth: this.clientWidth
			}), this.removeClassFromBody();
		},
		mouseoutDocument(e) {
			this.removeMouseEventListeners(), this.$emit("mouseoutDocument", {
				$event: e,
				clientHeight: this.clientHeight,
				clientWidth: this.clientWidth
			}), this.removeClassFromBody();
		},
		addMouseEventListeners() {
			document.addEventListener("mousemove", this.mousemove), document.addEventListener("mouseup", this.mouseup), document.addEventListener("mouseleave", this.mouseoutDocument);
		},
		removeMouseEventListeners() {
			document.removeEventListener("mousemove", this.mousemove), document.removeEventListener("mouseup", this.mouseup), document.removeEventListener("mouseleave", this.mouseoutDocument);
		},
		addClassToBody() {
			document.body.classList.add(this.bodyClass);
		},
		removeClassFromBody() {
			document.body.classList.remove(this.bodyClass);
		}
	},
	render() {
		return t("div", this.attributesResizer, [t("div", { class: "a_resizer__line" }), t(e, {
			class: "a_resizer__icon",
			icon: this.directionIcon
		})]);
	}
};
//#endregion
export { i as default };
