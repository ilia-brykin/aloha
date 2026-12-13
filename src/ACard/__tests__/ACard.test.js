import {
  createCommentVNode,
  Fragment,
  h,
  nextTick,
  ref,
} from "vue";
import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";

import ALink from "../../ALink/ALink";

import {
  setI18n,
  setLanguage,
  updateTranslation,
} from "../../ATranslation/compositionAPI/ATranslationAPI";

import ACard from "../ACard";
import {
  componentsPluginOptions,
} from "../../plugins/AComponentsPlugin";

describe("ACard", () => {
  afterEach(async() => {
    delete componentsPluginOptions.ACard;
    setI18n({});
    setLanguage("de");
    updateTranslation();
    await nextTick();
  });

  it("translates the heading with placeholders and uses the requested heading level", async() => {
    setI18n({ en: { _BUDGET_: "Budget {{ year }}" } });
    setLanguage("en");
    updateTranslation();
    await nextTick();
    const wrapper = mount(ACard, {
      props: { headerText: "_BUDGET_", headerTag: "h2", extra: { year: 2026 } },
      slots: { default: "Allocated funding" },
    });

    expect(wrapper.get("h2").text()).toBe("Budget 2026");
    expect(wrapper.get(".a_card__body").text()).toBe("Allocated funding");
  });

  it("gives the custom header precedence and keeps actions interactive", async() => {
    let clicks = 0;
    const wrapper = mount(ACard, {
      props: { headerText: "Fallback" },
      slots: {
        header: "<h3>Custom title</h3>",
        actions: () => h("button", { onClick: () => clicks++ }, "Edit"),
        footer: "Review required",
      },
    });

    expect(wrapper.get(".a_card__header h3").text()).toBe("Custom title");
    expect(wrapper.text()).not.toContain("Fallback");
    expect(wrapper.get(".a_card__footer").text()).toBe("Review required");
    await wrapper.get("button").trigger("click");
    expect(clicks).toBe(1);
  });

  it("omits optional sections and passes root attributes through", () => {
    const wrapper = mount(ACard, {
      attrs: { id: "portfolio", class: "a_shadow_md", "aria-label": "Portfolio" },
      slots: { default: "Content" },
    });

    expect(wrapper.find(".a_card__header").exists()).toBe(false);
    expect(wrapper.find(".a_card__footer").exists()).toBe(false);
    expect(wrapper.classes()).toEqual(expect.arrayContaining(["a_card", "a_shadow_md"]));
    expect(wrapper.attributes("id")).toBe("portfolio");
    expect(wrapper.attributes("aria-label")).toBe("Portfolio");
  });

  it("supports actions without a title and configurable heading defaults", () => {
    const actions = mount(ACard, { slots: { actions: "<button>Edit</button>" } });
    expect(actions.get(".a_card__header button").text()).toBe("Edit");

    componentsPluginOptions.ACard = { props: { headerTag: "h3", tag: "article", bodyClass: "a_p_0" } };
    const wrapper = mount(ACard, { props: { headerText: "Title" }, slots: { default: "Content" } });
    expect(wrapper.get("h3").text()).toBe("Title");
    expect(wrapper.element.tagName).toBe("ARTICLE");
    expect(wrapper.get(".a_card__body").classes()).toContain("a_p_0");
  });

  it("adds section classes using Vue class bindings and preserves the built-in classes", () => {
    const wrapper = mount(ACard, {
      props: {
        tag: "section",
        headerText: "Applications",
        headerClass: "a_bg_primary_subtle",
        bodyClass: ["a_p_0", { custom_body: true }],
        footerClass: { a_text_right: true, hidden_footer: false },
        actionsClass: "a_ml_auto",
      },
      attrs: { "aria-label": "Applications" },
      slots: { default: "Content", actions: "<button>Add</button>", footer: "2 applications" },
    });

    expect(wrapper.element.tagName).toBe("SECTION");
    expect(wrapper.attributes("aria-label")).toBe("Applications");
    expect(wrapper.get(".a_card__header").classes()).toContain("a_bg_primary_subtle");
    expect(wrapper.get(".a_card__body").classes()).toEqual(expect.arrayContaining(["a_p_0", "custom_body"]));
    expect(wrapper.get(".a_card__footer").classes()).toContain("a_text_right");
    expect(wrapper.get(".a_card__footer").classes()).not.toContain("hidden_footer");
    expect(wrapper.get(".a_card__actions").classes()).toContain("a_ml_auto");
  });

  it.each([
    ["header"],
    ["body"],
    ["footer"],
    ["header", "body"],
    ["header", "footer"],
    ["body", "footer"],
    ["header", "body", "footer"],
  ])("renders only the supplied sections: %j", (...sections) => {
    const slots = Object.fromEntries(sections.map(section => [section === "body" ? "default" : section, section]));
    const wrapper = mount(ACard, { slots });

    expect(wrapper.element.children).toHaveLength(sections.length);
    expect([...wrapper.element.children].map(element => element.textContent)).toEqual(sections);
  });

  it("omits conditional empty slots and updates sections when content appears", async() => {
    const show = ref(false);
    const wrapper = mount(ACard, {
      slots: {
        header: () => h(Fragment, null, [createCommentVNode("v-if")]),
        actions: () => createCommentVNode("v-if"),
        default: () => show.value ? h("p", "Content") : createCommentVNode("v-if"),
        footer: () => "  ",
      },
    });

    expect(wrapper.element.children).toHaveLength(0);
    show.value = true;
    await nextTick();
    expect(wrapper.element.children).toHaveLength(1);
    expect(wrapper.get(".a_card__body").text()).toBe("Content");
  });

  it("can disable dividers through props or component defaults", async() => {
    const wrapper = mount(ACard, { props: { isDivided: false } });
    expect(wrapper.classes()).toContain("a_card_no_dividers");
    await wrapper.setProps({ isDivided: true });
    expect(wrapper.classes()).not.toContain("a_card_no_dividers");

    componentsPluginOptions.ACard = { props: { isDivided: false } };
    expect(mount(ACard).classes()).toContain("a_card_no_dividers");
  });

  it("replaces the body with a configurable skeleton and clears busy after loading", async() => {
    const wrapper = mount(ACard, {
      props: { isLoading: true, skeleton: { rows: 5, avatar: true, animated: false, loading: false }, loadingText: "Fetching projects" },
      slots: { default: "Loaded projects" },
    });
    expect(wrapper.attributes("aria-busy")).toBe("true");
    expect(wrapper.findAll(".a_skeleton__row")).toHaveLength(5);
    expect(wrapper.find(".a_skeleton__avatar").exists()).toBe(true);
    expect(wrapper.get(".a_skeleton").classes()).not.toContain("a_skeleton_animated");
    expect(wrapper.get("[role=status]").text()).toBe("Fetching projects");
    expect(wrapper.text()).not.toContain("Loaded projects");

    await wrapper.setProps({ isLoading: false });
    expect(wrapper.attributes("aria-busy")).toBeUndefined();
    expect(wrapper.find(".a_skeleton").exists()).toBe(false);
    expect(wrapper.get(".a_card__body").text()).toBe("Loaded projects");
  });

  it("supports a custom skeleton template and the spinner alternative", async() => {
    const wrapper = mount(ACard, {
      props: { isLoading: true, loadingText: "Loading card", skeleton: { count: 2 } },
      slots: { skeleton: ({ index }) => h("span", { class: "placeholder" }, `Placeholder ${ index }`) },
    });
    expect(wrapper.findAll(".placeholder").map(item => item.text())).toEqual(["Placeholder 0", "Placeholder 1"]);
    await wrapper.setProps({ skeleton: false });
    expect(wrapper.find(".a_skeleton").exists()).toBe(false);
    expect(wrapper.get(".a_spinner").attributes("aria-label")).toBe("Loading card");
  });

  it("renders a covering card link without nesting interactive content", () => {
    const wrapper = mount(ACard, {
      props: { href: "/projects", target: "_blank", headerText: "Projects", headerTag: "h2" },
      slots: { default: "<button>Edit</button><a href='/help'>Help</a>" },
    });
    const link = wrapper.get(".a_card__link");
    expect(wrapper.classes()).toContain("a_card_linked");
    expect(wrapper.element.firstElementChild).toBe(link.element);
    expect(link.attributes("href")).toBe("/projects");
    expect(link.attributes("target")).toBe("_blank");
    expect(link.attributes("rel")).toBe("noopener noreferrer");
    expect(link.text()).toBe("Projects");
    expect(link.find("button").exists()).toBe(false);
    expect(link.find("a").exists()).toBe(false);
    expect(wrapper.get("h2").text()).toBe("Projects");
    expect(wrapper.find("h2 a").exists()).toBe(false);
    expect(wrapper.get(".a_card__body a").attributes("href")).toBe("/help");
  });

  it.each(["header", "default", "footer"])("keeps whole-card navigation with only the %s slot", slot => {
    const wrapper = mount(ACard, {
      props: { href: "/projects", linkText: "Open projects" },
      slots: { [slot]: "Custom content" },
    });
    expect(wrapper.element.children).toHaveLength(2);
    expect(wrapper.get(".a_card__link").text()).toBe("Open projects");
    expect(wrapper.get(".a_card__link").attributes("href")).toBe("/projects");
    expect(wrapper.findAll(".a_card__title")).toHaveLength(0);
    expect(wrapper.element.lastElementChild.textContent).toBe("Custom content");
  });

  it("uses an accessible card label when a visible title is absent", () => {
    const wrapper = mount(ACard, {
      props: { href: "/projects" },
      attrs: { "aria-label": "Open all projects" },
      slots: { default: "Content" },
    });
    expect(wrapper.get(".a_card__link").text()).toBe("Open all projects");
    expect(wrapper.find(".a_card__header").exists()).toBe(false);
  });

  it("passes route objects to ALink and gives to precedence over href", async() => {
    const route = { name: "Project", params: { id: 5 } };
    const wrapper = mount(ACard, {
      props: { to: route, href: "/fallback", headerText: "Project" },
      global: { components: { RouterLink: {
        name: "RouterLink",
        props: ["to"],
        render() {
          return h("a", { href: "/project/5", onClick: event => event.preventDefault() }, this.$slots.default?.());
        },
      } } },
    });
    expect(wrapper.getComponent(ALink).props("to")).toEqual(route);
    expect(wrapper.getComponent(ALink).props("href")).toBeUndefined();
    expect(wrapper.get("a").attributes("href")).toBe("/project/5");
    await wrapper.get("a").trigger("click");
    expect(wrapper.emitted("click")).toHaveLength(1);
    expect(wrapper.emitted("click")[0][0].$event.defaultPrevented).toBe(true);
  });

  it.each(["isDisabled", "isLoading"])("blocks navigation and slotted actions while %s", async state => {
    const action = vi.fn();
    const rootClick = vi.fn();
    const captureClick = vi.fn();
    const wrapper = mount(ACard, {
      props: { [state]: true, href: "/projects", headerText: "Projects" },
      attrs: { onClick: rootClick, onClickCapture: captureClick },
      slots: { actions: () => h("button", { class: "edit", onClick: action }, "Edit"), default: "Content" },
    });
    expect(wrapper.get("a").attributes("href")).toBeUndefined();
    await wrapper.get(".edit").trigger("click");
    expect(action).not.toHaveBeenCalled();
    expect(rootClick).not.toHaveBeenCalled();
    expect(captureClick).not.toHaveBeenCalled();
    expect(wrapper.element.hasAttribute("inert")).toBe(state === "isDisabled");
    expect(wrapper.attributes("aria-disabled")).toBe(state === "isDisabled" ? "true" : undefined);
    await wrapper.setProps({ [state]: false });
    expect(wrapper.get("a").attributes("href")).toBe("/projects");
    await wrapper.get(".edit").trigger("click");
    expect(action).toHaveBeenCalledOnce();
  });

  it("emits click once with the native event and card props", async() => {
    const handler = vi.fn();
    const wrapper = mount(ACard, {
      props: { headerText: "Projects" },
      attrs: { onClick: handler },
      slots: { default: "<p class='content'>Content</p>" },
    });
    await wrapper.get(".content").trigger("click");
    expect(handler).toHaveBeenCalledOnce();
    expect(wrapper.emitted("click")).toHaveLength(1);
    const payload = handler.mock.calls[0][0];
    expect(payload.$event).toBeInstanceOf(MouseEvent);
    expect(payload.props.headerText).toBe("Projects");
  });

  it("allows the card click listener to cancel link navigation", () => {
    const handler = vi.fn(({ $event }) => $event.preventDefault());
    const wrapper = mount(ACard, { props: { href: "/projects" }, attrs: { onClick: handler } });
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    wrapper.get(".a_card__link").element.dispatchEvent(event);
    expect(handler).toHaveBeenCalledOnce();
    expect(event.defaultPrevented).toBe(true);
  });

  it("emits before RouterLink handles the click so navigation can be cancelled", async() => {
    const navigate = vi.fn();
    const handler = vi.fn(({ $event }) => $event.preventDefault());
    const wrapper = mount(ACard, {
      props: { to: "/projects", headerText: "Projects" },
      attrs: { onClick: handler },
      global: { components: { RouterLink: {
        name: "RouterLink",
        props: ["to"],
        render() {
          return h("a", { href: this.to,
                          onClick: event => {
                            if (!event.defaultPrevented) {
                              navigate();
                            }
                            event.preventDefault();
                          } }, this.$slots.default?.());
        },
      } } },
    });
    await wrapper.get(".a_card__link").trigger("click");
    expect(handler).toHaveBeenCalledOnce();
    expect(navigate).not.toHaveBeenCalled();
  });

  it.each([
    "<button><span>Action</span></button>",
    "<a href='#details'><span>Details</span></a>",
    "<label><span>Field</span><input></label>",
    "<div role='button'><span>Custom action</span></div>",
    "<div tabindex='0'><span>Focusable content</span></div>",
  ])("does not activate the card from interactive content: %s", async content => {
    const wrapper = mount(ACard, { attrs: { tabindex: 0 }, slots: { default: content } });
    await wrapper.get(".a_card__body span").trigger("click");
    expect(wrapper.emitted("click")).toBeUndefined();
  });

  it("supports Enter and Space for a focusable action card without repeated activation", async() => {
    const wrapper = mount(ACard, { attrs: { tabindex: 0 }, slots: { default: "<button>Edit</button>" } });
    expect(wrapper.attributes("role")).toBe("button");
    expect(wrapper.classes()).toContain("a_card_interactive");
    await wrapper.trigger("keydown", { key: "Enter" });
    await wrapper.trigger("keydown", { key: "Enter", repeat: true });
    await wrapper.trigger("keyup", { key: "Enter" });
    expect(wrapper.emitted("click")).toHaveLength(1);
    await wrapper.trigger("keydown", { key: " " });
    await wrapper.trigger("keydown", { key: " ", repeat: true });
    expect(wrapper.emitted("click")).toHaveLength(1);
    await wrapper.trigger("keyup", { key: " " });
    expect(wrapper.emitted("click")).toHaveLength(2);
    await wrapper.get("button").trigger("keydown", { key: "Enter" });
    expect(wrapper.emitted("click")).toHaveLength(2);
    await wrapper.trigger("keydown", { key: " " });
    await wrapper.trigger("blur");
    await wrapper.trigger("keyup", { key: " " });
    expect(wrapper.emitted("click")).toHaveLength(2);
  });

  it("moves tabindex to the covering link without adding a second tab stop", () => {
    const wrapper = mount(ACard, { props: { href: "/projects" }, attrs: { tabindex: 0 } });
    expect(wrapper.attributes("tabindex")).toBeUndefined();
    expect(wrapper.attributes("role")).toBeUndefined();
    expect(wrapper.get(".a_card__link").attributes("tabindex")).toBe("0");
  });

  it("does not emit the outer card click for a nested card", async() => {
    const wrapper = mount(ACard, {
      slots: { default: () => h(ACard, { class: "nested" }, { default: () => "Nested content" }) },
    });
    await wrapper.get(".nested .a_card__body").trigger("click");
    expect(wrapper.emitted("click")).toBeUndefined();
    expect(wrapper.getComponent(".nested").emitted("click")).toHaveLength(1);
  });

  it.each(["isDisabled", "isLoading"])("disables action-card activation and interactive styling while %s", async state => {
    const wrapper = mount(ACard, { props: { [state]: true }, attrs: { tabindex: 0 } });
    expect(wrapper.classes()).not.toContain("a_card_interactive");
    expect(wrapper.attributes("tabindex")).toBe("-1");
    await wrapper.trigger("click");
    await wrapper.trigger("keydown", { key: "Enter" });
    await wrapper.trigger("keydown", { key: " " });
    await wrapper.trigger("keyup", { key: " " });
    expect(wrapper.emitted("click")).toBeUndefined();
    await wrapper.setProps({ [state]: false });
    expect(wrapper.classes()).toContain("a_card_interactive");
    expect(wrapper.attributes("tabindex")).toBe("0");
  });
});
