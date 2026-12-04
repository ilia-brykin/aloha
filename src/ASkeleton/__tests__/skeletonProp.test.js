import {
  describe,
  expect,
  it,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";

import AAccordion from "../../AAccordion/AAccordion";
import ACloak from "../../ACloak/ACloak";
import AList from "../../AList/AList";
import ALoading from "../../ALoading/ALoading";
import ATabs from "../../ATabs/ATabs";
import ATree from "../../ATree/ATree";

const SELECTOR = ".a_skeleton";

describe("skeleton prop", () => {
  it("ACloak: old behavior by default", () => {
    const wrapper = mount(ACloak);
    expect(wrapper.find(SELECTOR).exists()).toBe(false);
  });

  it("ACloak: skeleton true renders ASkeleton", () => {
    const wrapper = mount(ACloak, { props: { skeleton: true } });
    expect(wrapper.find(SELECTOR).exists()).toBe(true);
  });

  it("ACloak: skeleton object passes props", () => {
    const wrapper = mount(ACloak, { props: { skeleton: { rows: 5 } } });
    expect(wrapper.find(SELECTOR).exists()).toBe(true);
  });

  it("ALoading: no skeleton by default, skeleton while loading", () => {
    const slots = { default: () => "content" };
    expect(mount(ALoading, { props: { isLoading: true }, slots }).find(SELECTOR).exists()).toBe(false);
    expect(mount(ALoading, { props: { isLoading: true, skeleton: true }, slots }).find(SELECTOR).exists()).toBe(true);
    expect(mount(ALoading, { props: { isLoading: false, skeleton: true }, slots }).find(SELECTOR).exists()).toBe(false);
  });

  it.each([
    ["AList", AList, { data: [{ label: "a" }] }],
    ["AAccordion", AAccordion, { data: [] }],
    ["ATabs", ATabs, { data: [] }],
    ["ATree", ATree, { nodes: [] }],
  ])("%s: skeleton only with loading", (_name, component, props) => {
    expect(mount(component, { props: { ...props, skeleton: true } }).find(SELECTOR).exists()).toBe(false);
    expect(mount(component, { props: { ...props, skeleton: true, loading: true } }).find(SELECTOR).exists()).toBe(true);
    expect(mount(component, { props: { ...props, loading: true } }).find(SELECTOR).exists()).toBe(false);
  });
});
