import {
  describe,
  expect,
  it,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";
import {
  AInputNumberRange,
} from "../../../index";

describe("AInputNumberRange: attributes of the root", () => {
  it("an own class is added to the class of the component (not replaced)", () => {
    const wrapper = mount(AInputNumberRange, { props: { id: "range", label: "Range" }, attrs: { class: "a_mt_3 my_class" } });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(["a_input_number_range", "a_mt_3", "my_class"]));
    wrapper.unmount();
  });
});
