import {
  describe,
  expect,
  it,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";
import {
  ADatepickerRange,
} from "../../../index";

describe("ADatepickerRange: attributes of the root", () => {
  it("an own class is added to the class of the component (not replaced)", () => {
    const wrapper = mount(ADatepickerRange, { props: { id: "range", label: "Range" }, attrs: { class: "a_mt_3 my_class" } });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(["a_datepicker_range", "a_mt_3", "my_class"]));
    wrapper.unmount();
  });
});
