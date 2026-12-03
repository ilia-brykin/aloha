export default function DirectiveItemsAPI() {
  const directiveItems = {
    id: "directives",
    label: "Directives",
    icon: "CodeSquare",
    class: "test_menu_directives",
    to: {
      name: "PageDirectives",
    },
    children: [
      {
        id: "ClickOutside",
        label: "AClickOutside",
        class: "test_menu_click_outside",
        to: {
          name: "PageClickOutside",
        },
      },
      {
        id: "Focus",
        label: "AFocus",
        class: "test_menu_focus",
        to: {
          name: "PageFocus",
        },
      },
      {
        id: "OnHooks",
        label: "OnHooks",
        class: "test_menu_on_hooks",
        to: {
          name: "PageOnHooks",
        },
      },
      {
        id: "Resize",
        label: "AResize",
        class: "test_menu_resize",
        to: {
          name: "PageResize",
        },
      },
    ],
  };

  return {
    directiveItems,
  };
}
