import {
  nextTick,
} from "vue";
import {
  flushPromises,
  mount,
} from "@vue/test-utils";

import ATable from "../ATable";

export const COLUMNS = [
  { id: "a", label: "Alpha", keyLabel: "a" },
  { id: "b", label: "Beta", keyLabel: "b" },
];

export const getData = (ids = [1, 2, 3]) => ids.map(id => ({ id, a: `a${ id }`, b: `b${ id }`, c: `c${ id }` }));

export const wait = async(ms = 10) => {
  await new Promise(resolve => setTimeout(resolve, ms));
  await flushPromises();
  await nextTick();
};

export const keydown = (element, keyCode) => element.dispatchEvent(new KeyboardEvent("keydown", { keyCode, bubbles: true }));

// jsdom has no ResizeObserver, the table uses it for the scroll control
export const stubResizeObserver = () => {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
};

export const mountTable = async({ props = {}, slots = {} } = {}) => {
  const wrapper = mount(ATable, {
    attachTo: document.body,
    props: {
      id: "t",
      label: "Table",
      columns: COLUMNS,
      data: getData(),
      ...props,
    },
    slots: {
      preview: ({ row }) => `PREVIEW ${ row.a }`,
      ...slots,
    },
  });
  await wait();
  return wrapper;
};
