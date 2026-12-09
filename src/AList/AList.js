import {
  h,
} from "vue";

import AListItem from "./AListItem/AListItem";

import PlainTextAPI from "./compositionAPI/PlainTextAPI";
import TagAPI from "./compositionAPI/TagAPI";
import VirtualAPI from "./compositionAPI/VirtualAPI";
import {
  getVirtualProps,
} from "../compositionAPI/VirtualListAPI";

import {
  getPropDefault,
} from "../plugins/AComponentsPlugin";
import {
  isSkeleton,
  renderSkeleton,
} from "../ASkeleton/utils/renderSkeleton";
import {
  get,
} from "lodash-es";

export default {
  name: "AList",
  props: {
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
    data: {
      type: Array,
      required: false,
      default: () => [],
    },
    isDataSimpleArray: {
      type: Boolean,
      required: false,
      default: false,
    },
    isHtml: {
      type: Boolean,
      required: false,
      default: true,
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
      required: false,
      default: "span",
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
    loading: {
      type: Boolean,
      required: false,
    },
    skeleton: {
      type: [Boolean, Object],
      required: false,
      default: () => getPropDefault({ componentName: "AList", propName: "skeleton", defaultValue: false }),
    },
    tag: {
      type: String,
      required: false,
      default: "ul",
    },
    ...getVirtualProps({ componentName: "AList" }),
    // CSS height of the list with the virtual scrolling (the list scrolls inside), without it the page scrolls
    virtualHeight: {
      type: [Number, String],
      required: false,
      default: () => getPropDefault({ componentName: "AList", propName: "virtualHeight" }),
    },
  },
  setup(props) {
    const {
      tagLocal,
    } = TagAPI(props);

    const {
      plainText,
    } = PlainTextAPI(props);

    const {
      isVirtualActive,
      onFocusinVirtual,
      onFocusoutVirtual,
      virtualBlockTop,
      virtualItems,
      virtualItemSizeLocal,
      virtualListRef,
      virtualScrollRef,
      virtualStyleScroll,
      virtualTotalHeight,
    } = VirtualAPI(props);

    return {
      isVirtualActive,
      onFocusinVirtual,
      onFocusoutVirtual,
      plainText,
      tagLocal,
      virtualBlockTop,
      virtualItems,
      virtualItemSizeLocal,
      virtualListRef,
      virtualScrollRef,
      virtualStyleScroll,
      virtualTotalHeight,
    };
  },
  render() {
    if (this.loading && isSkeleton(this.skeleton)) {
      return renderSkeleton(this.skeleton, { title: false });
    }

    const renderItem = ({ item, itemIndex, attributes }) => {
      const KEY = this.keyId ? get(item, this.keyId) : itemIndex;
      return h(AListItem, {
        key: KEY,
        ...attributes,
        classItem: this.classItem,
        classMain: this.classMain,
        isDataSimpleArray: this.isDataSimpleArray,
        item,
        itemIndex,
        keyChildren: this.keyChildren,
        keyId: this.keyId,
        keyLabel: this.keyLabel,
        keyLabelCallback: this.keyLabelCallback,
        labelTag: this.labelTag,
        listItemTag: this.listItemTag,
        separator: this.separator,
        separatorHtml: this.separatorHtml,
        tag: this.tag,
      }, this.$slots);
    };

    if (this.isVirtualActive) {
      const COUNT = this.data.length;
      const IS_OL = this.tag === "ol";
      const LIST = h(this.tag, {
        ref: "virtualListRef",
        class: [this.classMain, "a_list_virtual"],
        style: {
          height: `${ this.virtualTotalHeight }px`,
          // ol: room for the longest number (the default padding has room for about 3 digits)
          paddingInlineStart: IS_OL && `${ COUNT }`.length > 3 ? `calc(${ `${ COUNT }`.length + 1 }ch + 0.75rem)` : undefined,
        },
        onFocusin: this.onFocusinVirtual,
        onFocusout: this.onFocusoutVirtual,
      }, [
        // the place of the items above the visible area
        h(this.listItemTag, {
          key: "a_list_virtual_spacer",
          "aria-hidden": "true",
          class: "a_list_virtual__spacer",
          role: "presentation",
          style: { height: `${ this.virtualBlockTop }px` },
        }),
        ...this.virtualItems.map(({ item, itemIndex, pinnedStyle }) => renderItem({
          item,
          itemIndex,
          attributes: {
            "aria-posinset": itemIndex + 1,
            "aria-setsize": COUNT,
            class: "a_list_virtual__item",
            "data-virtual-index": itemIndex,
            isVirtual: true,
            style: { height: `${ this.virtualItemSizeLocal }px`, ...pinnedStyle },
            value: IS_OL ? itemIndex + 1 : undefined,
          },
        })),
      ]);
      if (!this.virtualStyleScroll) {
        return LIST;
      }
      // a scrolled area must be reachable with the keyboard (WCAG 2.1.1)
      return h("div", {
        ref: "virtualScrollRef",
        class: "a_list_virtual__scroll",
        style: this.virtualStyleScroll,
        tabindex: 0,
      }, [LIST]);
    }

    if (this.isHtml) {
      return h(this.tag, {
        class: this.classMain,
      }, [
        this.data.map((item, itemIndex) => renderItem({ item, itemIndex })),
      ]);
    }

    return h(this.tagLocal, null, this.plainText);
  },
};
