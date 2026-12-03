export default function CssItemsAPI() {
  const cssItems = {
    id: "css",
    label: "CSS",
    icon: "Palette",
    class: "test_menu_css",
    to: {
      name: "PageCss",
    },
    children: [
      {
        id: "PageTheming",
        label: "Theming",
        class: "test_menu_theming",
        to: {
          name: "PageTheming",
        },
      },
      {
        id: "PageBadge",
        label: "Badge",
        class: "test_menu_badge",
        to: {
          name: "PageBadge",
        },
      },
      {
        id: "PageColumns",
        label: "Columns",
        class: "test_menu_columns",
        to: {
          name: "PageColumns",
        },
      },
      {
        id: "PageColors",
        label: "Colors",
        class: "test_menu_colors",
        to: {
          name: "PageColors",
        },
      },
      {
        id: "PageDisplay",
        label: "Display",
        class: "test_menu_display",
        to: {
          name: "PageDisplay",
        },
      },
      {
        id: "PageFloat",
        label: "Float",
        class: "test_menu_float",
        to: {
          name: "PageFloat",
        },
      },
      {
        id: "PageOverflow",
        label: "Overflow",
        class: "test_menu_overflow",
        to: {
          name: "PageOverflow",
        },
      },
      {
        id: "PageScreenreader",
        label: "Screen reader",
        class: "test_menu_screenreader",
        to: {
          name: "PageScreenreader",
        },
      },
      {
        id: "PageVerticalAlign",
        label: "Vertical align",
        class: "test_menu_vertical_align",
        to: {
          name: "PageVerticalAlign",
        },
      },
      {
        id: "PagePosition",
        label: "Position",
        class: "test_menu_position",
        to: {
          name: "PagePosition",
        },
      },
      {
        id: "PageSpacing",
        label: "Spacing",
        class: "test_menu_spacing",
        to: {
          name: "PageSpacing",
        },
      },
      {
        id: "PageText",
        label: "Text",
        class: "test_menu_text",
        to: {
          name: "PageText",
        },
      },
      {
        id: "PageTile",
        label: "Tile",
        class: "test_menu_tile",
        to: {
          name: "PageTile",
        },
      },
      {
        id: "PageUtilities",
        label: "Utilities",
        class: "test_menu_utilities",
        to: {
          name: "PageUtilities",
        },
      },
    ],
  };

  return {
    cssItems,
  };
}
