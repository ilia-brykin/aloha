import { AKeyId as e } from "../const/AKeys.js";
import t from "./AAccordionItem/AAccordionItem.js";
import n from "./compositionAPI/DataAPI.js";
import r from "./compositionAPI/IndexesForOpenAPI.js";
import i from "./compositionAPI/ToggleAPI.js";
import { getPropDefault as a } from "../plugins/AComponentsPlugin.js";
import { isSkeleton as o, renderSkeleton as s } from "../ASkeleton/utils/renderSkeleton.js";
import { computed as c, h as l } from "vue";
import { uniqueId as u } from "lodash-es";
//#region src/AAccordion/AAccordion.js
var d = {
	name: "AAccordion",
	provide() {
		return {
			alwaysOpen: c(() => this.alwaysOpen),
			alwaysTranslate: c(() => this.alwaysTranslate),
			extra: c(() => this.extra),
			headerTag: c(() => this.headerTag),
			classBody: c(() => this.classBody),
			classButton: c(() => this.classButton),
			classHeader: c(() => this.classHeader),
			disabled: c(() => this.disabled),
			id: c(() => this.id),
			idsForOpen: c(() => this.idsForOpen),
			isCaret: c(() => this.isCaret),
			keyChildren: c(() => this.keyChildren),
			keyClassBody: c(() => this.keyClassBody),
			keyClassButton: c(() => this.keyClassButton),
			keyClassHeader: c(() => this.keyClassHeader),
			keyContent: c(() => this.keyContent),
			keyIsRender: c(() => this.keyIsRender),
			keyIsRenderBodyByFirstOpen: c(() => this.keyIsRenderBodyByFirstOpen),
			keyLabel: c(() => this.keyLabel),
			oneItemAlwaysOpen: c(() => this.oneItemAlwaysOpen),
			readonly: c(() => this.readonly),
			withGap: c(() => this.withGap),
			toggle: this.toggleLocal
		};
	},
	props: {
		alwaysOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		alwaysTranslate: {
			type: Boolean,
			required: !1
		},
		classBody: {
			type: [String, Object],
			required: !1,
			default: ""
		},
		classButton: {
			type: [String, Object],
			required: !1,
			default: void 0
		},
		classHeader: {
			type: [String, Object],
			required: !1,
			default: ""
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		extra: {
			type: Object,
			required: !1,
			default: void 0
		},
		headerTag: {
			type: String,
			required: !1,
			default: "h3"
		},
		id: {
			type: String,
			required: !1,
			default: () => u("accordion_")
		},
		idsForOpenDefault: {
			type: Array,
			required: !1,
			default: () => []
		},
		isCaret: {
			type: Boolean,
			required: !1,
			default: !0
		},
		data: {
			type: Array,
			required: !0
		},
		keyClassBody: {
			type: String,
			required: !1,
			default: "classBody"
		},
		keyClassButton: {
			type: String,
			required: !1,
			default: "classButton"
		},
		keyClassHeader: {
			type: String,
			required: !1,
			default: "classHeader"
		},
		keyContent: {
			type: String,
			required: !1,
			default: "content"
		},
		keyId: {
			type: String,
			required: !1,
			default: void 0
		},
		keyIsRender: {
			type: String,
			required: !1,
			default: "isRender"
		},
		keyIsRenderBodyByFirstOpen: {
			type: String,
			required: !1,
			default: "isRenderBodyByFirstOpen"
		},
		keyLabel: {
			type: String,
			required: !1,
			default: "label"
		},
		oneItemAlwaysOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		keyChildren: {
			type: String,
			required: !1,
			default: "children"
		},
		modelValue: {
			type: Array,
			required: !1,
			default: void 0
		},
		prevent: {
			type: Boolean,
			required: !1
		},
		readonly: {
			type: Boolean,
			required: !1
		},
		loading: {
			type: Boolean,
			required: !1
		},
		skeleton: {
			type: [Boolean, Object],
			required: !1,
			default: () => a({
				componentName: "AAccordion",
				propName: "skeleton",
				defaultValue: !1
			})
		},
		stop: {
			type: Boolean,
			required: !1
		},
		withGap: {
			type: Boolean,
			required: !1
		},
		indexesForOpen: {
			type: Array,
			required: !1,
			default: () => []
		}
	},
	emits: ["toggle", "update:modelValue"],
	setup(e, t) {
		let { idsForOpen: a, initIdsForOpen: o, toggleLocal: s } = i(e, t), { dataWithIds: c } = n(e), { initIdsFromIndexesForOpen: l } = r(e, {
			idsForOpen: a,
			dataWithIds: c
		});
		return o(), l(), {
			dataWithIds: c,
			idsForOpen: a,
			toggleLocal: s
		};
	},
	render() {
		return this.loading && o(this.skeleton) ? l("div", { class: "a_accordion" }, [s(this.skeleton, {
			title: !1,
			rows: 3
		})]) : l("div", { class: ["a_accordion", { a_accordion_one_always_open: this.oneItemAlwaysOpen && !this.alwaysOpen }] }, [this.dataWithIds.map((n, r) => l(t, {
			key: n[e],
			item: n,
			itemIndex: r,
			isParentOpen: !0,
			itemsCount: this.dataWithIds.length,
			keyId: this.keyId
		}, this.$slots))]);
	}
};
//#endregion
export { d as default };
