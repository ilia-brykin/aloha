import e from "./compositionAPI/ObserverAPI.js";
import { h as t, onBeforeUnmount as n, onMounted as r } from "vue";
//#region src/AInfiniteScroll/AInfiniteScroll.js
var i = {
	name: "AInfiniteScroll",
	props: {
		callback: {
			type: Function,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		rootMargin: {
			type: String,
			required: !1,
			default: "300px"
		},
		sentinelTag: {
			type: String,
			required: !1,
			default: "span"
		},
		tag: {
			type: String,
			required: !1,
			default: "div"
		},
		threshold: {
			type: [Number, Array],
			required: !1,
			default: .5
		}
	},
	setup(t) {
		let { disconnectObserver: i, sentinelRef: a, setIntersectionObserver: o, setObserverOptions: s, startObserver: c } = e(t);
		return r(() => {
			s(), o(), c();
		}), n(() => {
			i();
		}), { sentinelRef: a };
	},
	render() {
		return t(this.tag, {}, [this.$slots.default ? this.$slots.default() : null, t(this.sentinelTag, {
			ref: "sentinelRef",
			style: "height: 1px; display: block;",
			"aria-hidden": !0
		})]);
	}
};
//#endregion
export { i as default };
