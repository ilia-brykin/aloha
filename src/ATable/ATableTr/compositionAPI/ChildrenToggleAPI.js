import {
  computed,
  ref,
  toRef,
} from "vue";

export default function ChildrenToggleAPI(props, { emit }, {
  hasChildren = computed(() => false),
}) {
  const isOneOfParentsClose = toRef(props, "isOneOfParentsClose");
  const isTreeCollapsible = toRef(props, "isTreeCollapsible");
  const isTreeOpened = toRef(props, "isTreeOpened");
  const virtualTreeOpen = toRef(props, "virtualTreeOpen");

  const isChildrenOpenLocal = ref(false);
  // virtual tree: the open state is in the table (the rows are rendered and destroyed while scrolling)
  const isVirtualTree = computed(() => virtualTreeOpen.value !== undefined);
  const isChildrenOpen = computed(() => {
    return isVirtualTree.value ? virtualTreeOpen.value : isChildrenOpenLocal.value;
  });

  const ariaExpanded = computed(() => {
    if (!hasChildren.value) {
      return undefined;
    }

    return isChildrenOpen.value;
  });

  const rowClassChildren = computed(() => {
    return {
      a_table__row_has_children: hasChildren.value,
      a_table__row_hide: isOneOfParentsClose.value,
      a_table__row_level_open: hasChildren.value && isChildrenOpen.value,
    };
  });

  const isOneOfParentsCloseForChildren = computed(() => {
    return !!(isOneOfParentsClose.value || !isChildrenOpen.value);
  });

  const toggleChildren = () => {
    if (isVirtualTree.value) {
      emit("toggleVirtualTree");
      return;
    }
    isChildrenOpenLocal.value = !isChildrenOpenLocal.value;
  };

  const initIsChildrenOpen = () => {
    if (!isTreeCollapsible.value || isTreeOpened.value) {
      isChildrenOpenLocal.value = true;
    }
  };


  return {
    ariaExpanded,
    initIsChildrenOpen,
    isOneOfParentsCloseForChildren,
    rowClassChildren,
    toggleChildren,
  };
}
