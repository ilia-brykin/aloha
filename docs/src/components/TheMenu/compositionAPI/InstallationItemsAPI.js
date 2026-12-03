export default function InstallationItemsAPI() {
  const installationItems = {
    id: "installation",
    label: "Installation",
    icon: "BoxArrowInDown",
    class: "test_menu_installation",
    to: {
      name: "PageQuickStart",
    },
  };

  return {
    installationItems,
  };
}
