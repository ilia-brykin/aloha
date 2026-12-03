import {
  getTranslatedText,
} from "aloha-vue";

import componentPages from "./componentPages.json";

const LABELS = {
  Start: "HOME",
  Installation: "INSTALLATION",
  Migrations: "MIGRATIONS",
  "Migration 2.x -> 3.0.x": "MIGRATION_2_TO_3",
  "Migration 1.2.x -> 2.0.x": "MIGRATION_1_TO_2",
  Plugins: "PLUGINS",
  Skills: "SKILLS",
  "About skills": "SKILLS_ABOUT",
  "Components plugin": "COMPONENTS_PLUGIN",
  "Icons plugin": "ICONS_PLUGIN",
  "Mobile plugin": "MOBILE_PLUGIN",
  "Page tab title plugin": "PAGE_TITLE_PLUGIN",
  Components: "COMPONENTS",
  Form: "FORMS",
  Fieldset: "FIELDSETS",
  Menu: "MENUS",
  Modal: "MODALS",
  Progress: "PROGRESS",
  Tables: "TABLES",
  Wizard: "WIZARDS",
  CSS: "CSS",
  Theming: "THEMING",
  Badge: "BADGE",
  Columns: "COLUMNS",
  Colors: "COLORS",
  Display: "DISPLAY",
  Float: "FLOAT",
  Overflow: "OVERFLOW",
  "Screen reader": "SCREEN_READER",
  "Vertical align": "VERTICAL_ALIGN",
  Position: "POSITION",
  Spacing: "SPACING",
  Text: "TEXT",
  Tile: "TILE",
  Utilities: "UTILITIES",
  Directives: "DIRECTIVES",
  Functions: "FUNCTIONS",
  Filters: "FILTERS",
  Utils: "UTILS",
  "Utils math": "MATH",
  Rest: "MORE",
  Scale: "SCALE",
};

export function localizeMenuItems(items) {
  return items.map(item => {
    const component = componentPages[item.to?.name];
    const key = LABELS[item.label];
    return {
      ...item,
      // Stable English labels also keep generated llms paths independent of locale.
      documentationLabel: item.label,
      label: component?.label ?? (key ? `_DOCS_MENU_${ key }_` : item.label === "OnHooks" ? "AOnHooks" : item.label === "Svg" ? "SVG" : item.label),
      ...(component ? { slot: "component", searchKeys: component.searchKeys } : {}),
      ...(item.children ? { children: localizeMenuItems(item.children) } : {}),
    };
  });
}

export function getMenuSearchText(item) {
  const translate = placeholder => getTranslatedText({ placeholder });
  return [
    translate(item.label),
    item.documentationLabel,
    item.to?.name,
    ...(item.searchKeys || []).map(translate),
  ].filter(Boolean).join(" ").replace(/<[^>]*>/g, " ");
}
