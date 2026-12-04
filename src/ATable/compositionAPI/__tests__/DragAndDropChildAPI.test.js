import {
  h,
  ref,
} from "vue";
import {
  describe,
  expect,
  it,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";

import DragAndDropChildAPI from "../DragAndDropChildAPI";

const mountItem = () => {
  const emitted = [];
  const Component = {
    props: ["column", "columnIndex", "columnIndexDraggable"],
    setup(props) {
      const {
        attributesForRoot,
        root,
      } = DragAndDropChildAPI(props, { emit: name => emitted.push(name) }, { classOverString: "over" });

      return {
        attributesForRoot,
        root,
      };
    },
    render() {
      return h("div", this.attributesForRoot);
    },
  };
  const wrapper = mount(Component, {
    props: { column: {}, columnIndex: 1, columnIndexDraggable: 0 },
    global: {
      provide: {
        isColumnsDnd: ref(true),
        isLoadingOptions: ref(false),
      },
    },
  });
  return { emitted, wrapper };
};

describe("DragAndDropChildAPI", () => {
  it("dragend removes the classes from the element of the event", () => {
    const { emitted, wrapper } = mountItem();
    const element = wrapper.element;
    element.classList.add("a_table__drag_element", "over_right");

    element.dispatchEvent(new Event("dragend"));

    expect(element.classList.contains("a_table__drag_element")).toBe(false);
    expect(element.classList.contains("over_right")).toBe(false);
    expect(emitted).toContain("dragendParent");
  });

  it("dragend and dragstart do not throw if the target of the event is not an element (text node)", () => {
    const { emitted, wrapper } = mountItem();
    const element = wrapper.element;
    element.classList.add("a_table__drag_element");

    const dragend = new Event("dragend");
    Object.defineProperty(dragend, "target", { value: document.createTextNode("text") });
    expect(() => element.dispatchEvent(dragend)).not.toThrow();
    expect(emitted).toContain("dragendParent");
    expect(element.classList.contains("a_table__drag_element")).toBe(false);

    const dragstart = new Event("dragstart");
    Object.defineProperty(dragstart, "target", { value: document.createTextNode("text") });
    expect(() => element.dispatchEvent(dragstart)).not.toThrow();
    expect(emitted).toContain("dragstartParent");
  });
});
