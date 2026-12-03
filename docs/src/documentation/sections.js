import MenuItemsAPI from "../components/TheMenu/compositionAPI/MenuItemsAPI";

export const DOCUMENTATION_SECTIONS = [
  { id: "migrations", routeName: "PageMigrations", path: "/migrations", label: "Migrations", icon: "Shuffle" },
  { id: "plugins", routeName: "PagePlugins", path: "/plugins", label: "Plugins", icon: "Plugin" },
  { id: "components", routeName: "PageComponents", path: "/components", label: "Components", icon: "Puzzle" },
  { id: "css", routeName: "PageCss", path: "/css", label: "CSS", icon: "Palette" },
  { id: "directives", routeName: "PageDirectives", path: "/directives", label: "Directives", icon: "CodeSquare" },
  { id: "functions", routeName: "PageFunctionsOverview", path: "/functions", label: "Functions", icon: "Code" },
  { id: "skills", routeName: "PageSkills", path: "/skills", label: "Skills", icon: "Stars" },
];

// Both navigation and overview pages use the menu as their source of links.
export function getDocumentationSections() {
  const { menuItems } = MenuItemsAPI();
  return DOCUMENTATION_SECTIONS.map(section => {
    const item = menuItems.find(menuItem => menuItem.id === section.id);
    const flatten = items => items.flatMap(child => child.children ? flatten(child.children) : [child]);
    const directLinks = item.children.filter(child => !child.children);
    const groups = [];
    if (directLinks.length) {
      groups.push({ id: "general", label: "_DOCS_GENERAL_", items: directLinks });
    }
    item.children.filter(child => child.children).forEach(child => {
      groups.push({ id: child.id, label: child.label, items: flatten(child.children) });
    });
    return {
      ...section,
      label: item.label,
      description: `_DOCS_${ section.id.toUpperCase() }_DESCRIPTION_`,
      to: { name: section.routeName },
      groups,
      count: groups.reduce((total, group) => total + group.items.length, 0),
    };
  });
}
