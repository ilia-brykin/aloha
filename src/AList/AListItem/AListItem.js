import {
  h,
  withDirectives,
} from "vue";

import ChildrenAPI from "./compositionAPI/ChildrenAPI";
import LabelAPI from "./compositionAPI/LabelAPI";

import AList from "../AList";
import ASafeHtml from "../../directives/ASafeHtml";

export default {
  name: "AListItem",
  props: {
    isVirtual: {
      type: Boolean,
      required: false,
    },
    classItem: {
      type: [String, Object, Array],
      required: false,
      default: undefined,
    },
    classMain: {
      type: [String, Object, Array],
      required: false,
      default: undefined,
    },
    item: {
      type: [Object, String, Number, Array],
      required: true,
    },
    itemIndex: {
      type: Number,
      required: true,
    },
    isDataSimpleArray: {
      type: Boolean,
      required: false,
      default: false,
    },
    keyChildren: {
      type: String,
      required: false,
      default: undefined,
    },
    keyId: {
      type: String,
      required: false,
      default: undefined,
    },
    keyLabel: {
      type: String,
      required: false,
      default: undefined,
    },
    keyLabelCallback: {
      type: Function,
      required: false,
      default: undefined,
    },
    labelTag: {
      type: String,
      required: true,
    },
    listItemTag: {
      type: String,
      required: false,
      default: "li",
    },
    separator: {
      type: String,
      required: false,
      default: undefined,
    },
    separatorHtml: {
      type: String,
      required: false,
      default: undefined,
    },
    tag: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const {
      children,
      hasChildren,
    } = ChildrenAPI(props);

    const {
      label,
    } = LabelAPI(props);

    return {
      children,
      hasChildren,
      label,
    };
  },
  render() {
    const CONTENT = [
      this.$slots.listItem ?
        this.$slots.listItem({
          item: this.item,
          itemIndex: this.itemIndex,
        }) :
        withDirectives(h(this.labelTag), [
          [ASafeHtml, this.label],
        ]),
      this.separator ?
        h("span", {}, this.separator) :
        "",
      this.hasChildren
? h(AList, {
  classItem: this.classItem,
  classMain: this.classMain,
  data: this.children,
  isDataSimpleArray: this.isDataSimpleArray,
  keyChildren: this.keyChildren,
  keyId: this.keyId,
  keyLabel: this.keyLabel,
  keyLabelCallback: this.keyLabelCallback,
  labelTag: this.labelTag,
  listItemTag: this.listItemTag,
  separator: this.separator,
  separatorHtml: this.separatorHtml,
  tag: this.tag,
}, this.$slots)
: "",
      this.separatorHtml
? withDirectives(h("div"), [
  [ASafeHtml, this.separatorHtml],
])
: "",
    ];
    return h(this.listItemTag, {
      class: this.classItem,
    }, this.isVirtual ?
      // virtual list: the text is cut in this box, not in the item (overflow of the item hides the marker of ol / ul)
      [h("div", { class: "a_list_virtual__content" }, CONTENT)] :
      CONTENT);
  },
};
