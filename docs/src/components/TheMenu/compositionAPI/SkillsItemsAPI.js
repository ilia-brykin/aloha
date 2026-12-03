export default function SkillsItemsAPI() {
  const skillsItems = {
    id: "skills",
    label: "Skills",
    icon: "Stars",
    class: "test_menu_skills",
    to: {
      name: "PageSkills",
    },
    children: [
      {
        id: "PageSkillsAbout",
        label: "About skills",
        class: "test_menu_skills_about",
        to: {
          name: "PageSkillsAbout",
        },
      },
      {
        id: "PageSkillClientAlohaVue",
        label: "client-aloha-vue",
        class: "test_menu_skill_client_aloha_vue",
        to: {
          name: "PageSkillClientAlohaVue",
        },
      },
      {
        id: "PageSkillClientAlohaVueModal",
        label: "client-aloha-vue-modal",
        class: "test_menu_skill_client_aloha_vue_modal",
        to: {
          name: "PageSkillClientAlohaVueModal",
        },
      },
    ],
  };

  return {
    skillsItems,
  };
}
