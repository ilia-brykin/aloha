import {
  h,
  Teleport,
} from "vue";

import {
  getTranslatedText,
} from "../../../ATranslation/compositionAPI/UtilsAPI";

import {
  AKeyId,
  AKeyLabel,
} from "../../../const/AKeys";
import {
  getHighlightParts,
} from "./text";
import {
  isNil,
  toString,
} from "lodash-es";

/**
 * The list of the suggestions for ACombobox and AInputTags. "vm" is the component (this in render),
 * it has the values of ComboboxAPI in its setup.
 */
function getGroupLabel(vm, group) {
  const LABEL = toString(group);
  return vm.translateData ?
    getTranslatedText({ placeholder: LABEL, alwaysTranslate: vm.alwaysTranslate }) :
    LABEL;
}

function renderOption(vm, { item, index, top, group }) {
  const IS_VIRTUAL = top !== undefined;
  const IS_ACTIVE = index === vm.activeIndex;
  const IS_DISABLED = vm.isItemDisabled(item);
  const PARTS = getHighlightParts(item[AKeyLabel], vm.searchText, {
    filterMode: vm.filterMode,
    ignoreDiacritics: vm.ignoreDiacritics,
  });
  const HIGHLIGHT = PARTS.map(part => {
    return part.isMatch ? h("mark", { class: "a_search_highlight" }, part.text) : part.text;
  });
  // virtual list with groups: the header can be not in the DOM, the option says its group
  const GROUP_SR = IS_VIRTUAL && !isNil(group) ?
    h("span", { class: "a_sr_only" }, `, ${ getGroupLabel(vm, group) }`) :
    null;

  return h("li", {
    key: `${ index }_${ toString(item[AKeyId]) }`,
    id: vm.getOptionId(index),
    role: "option",
    "aria-disabled": IS_DISABLED ? "true" : undefined,
    "aria-selected": IS_ACTIVE ? "true" : "false",
    class: ["a_combobox__option", {
      a_combobox__option_active: IS_ACTIVE,
      a_combobox__option_disabled: IS_DISABLED,
      a_combobox__option_virtual: IS_VIRTUAL,
    }],
    // virtual list: not all options are in the DOM, the screen reader gets the position from these attributes
    "aria-posinset": IS_VIRTUAL ? index + 1 : undefined,
    "aria-setsize": IS_VIRTUAL ? vm.suggestions.length : undefined,
    "data-virtual-index": IS_VIRTUAL ? index : undefined,
    style: IS_VIRTUAL ?
      { top: `${ top }px`, height: `${ vm.virtualItemSizeLocal }px` } :
      undefined,
    onClick: () => vm.selectOption(index),
  }, [
    vm.$slots.option ?
      vm.$slots.option({
        highlight: HIGHLIGHT,
        index,
        isActive: IS_ACTIVE,
        isDisabled: IS_DISABLED,
        item: vm.getOriginalItem(item),
        label: item[AKeyLabel],
        parts: PARTS,
      }) :
      HIGHLIGHT,
    GROUP_SR,
  ]);
}

// virtual list: the header of a group is a row of the flat list, only for the eyes (the options say their group)
function renderGroupHeaderVirtual(vm, { group, groupIndex, top }) {
  return h("li", {
    key: `group_${ groupIndex }_${ toString(group) }`,
    class: "a_combobox__group__label a_combobox__group__label_virtual",
    role: "presentation",
    "aria-hidden": "true",
    style: { top: `${ top }px`, height: `${ vm.virtualItemSizeLocal }px` },
  }, getGroupLabel(vm, group));
}

// WAI-ARIA grouped listbox: <li role="none"><ul role="group" aria-labelledby> header + options
function renderOptions(vm) {
  if (vm.isVirtualActive) {
    return vm.virtualEntries.map(entry => {
      return entry.isGroup ? renderGroupHeaderVirtual(vm, entry) : renderOption(vm, entry);
    });
  }
  return vm.optionGroups.map((group, groupIndex) => {
    if (isNil(group.group)) {
      return group.options.map(option => renderOption(vm, option));
    }
    const HEADER_ID = `${ vm.htmlIdLocal }_group_${ groupIndex }`;
    const LABEL = toString(group.group);
    return h("li", {
      key: `group_${ groupIndex }_${ LABEL }`,
      role: "none",
    }, [
      h("ul", {
        class: "a_combobox__group",
        role: "group",
        "aria-labelledby": HEADER_ID,
      }, [
        h("li", {
          id: HEADER_ID,
          class: "a_combobox__group__label",
          role: "presentation",
        }, getGroupLabel(vm, group.group)),
        ...group.options.map(option => renderOption(vm, option)),
      ]),
    ]);
  });
}

/**
 * The popup with the listbox: in the page all the time (aria-controls of the listbox), hidden while closed.
 * footer: optional content under the list (AInputTags: add all).
 */
export function renderListboxPopup(vm, { listboxId, hasLabel, footer = null }) {
  return h(Teleport, {
    to: vm.popperContainerIdSelector,
    disabled: !vm.isTeleported,
  }, [
    h("div", {
      ref: "popupRef",
      class: ["a_combobox__popup", {
        a_combobox__popup_in_body: vm.isTeleported && !vm.isSheet,
        a_combobox__popup_sheet: vm.isSheet,
      }],
      "data-owner": vm.htmlIdLocal,
      hidden: !vm.isPopupVisible,
      style: vm.popupStyle,
      // a click in the list keeps the focus in the input
      onMousedown: vm.onOptionMousedown,
    }, [
      h("ul", {
        ref: "listboxRef",
        id: listboxId,
        role: "listbox",
        "aria-labelledby": hasLabel ? `${ vm.htmlIdLocal }_label` : undefined,
        class: ["a_combobox__listbox", {
          a_combobox__listbox_virtual: vm.isVirtualActive,
        }],
        // virtual list: the height of all options, so the scrollbar of the popup shows the whole list
        style: vm.isVirtualActive ? { height: `${ vm.virtualTotalHeight }px` } : undefined,
        hidden: !vm.isListVisible,
      }, vm.isListVisible ? renderOptions(vm) : []),
      vm.isEmptyVisible && h("div", {
        "aria-hidden": "true",
        class: "a_combobox__empty",
      }, vm.statusText),
      footer,
    ]),
  ]);
}

// the live region is always in the page, only its text changes
export function renderListboxStatus(vm) {
  return h("span", {
    class: "a_sr_only a_combobox__status",
    role: "status",
  }, vm.statusText);
}
