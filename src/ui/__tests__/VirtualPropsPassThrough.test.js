import {
  afterEach,
  describe,
  expect,
  it,
} from "vitest";
import {
  mount,
} from "@vue/test-utils";
import {
  AMultiselectOrdered,
  ASelect,
  ASelectIcon,
  ASelectStyle,
} from "../../index";

const VIRTUAL_PROPS = {
  isVirtual: true,
  virtualItemSize: 30,
  virtualMinItems: 50,
  virtualOverscan: 7,
};

// Small fixtures keep prop-forwarding checks independent of the built-in style catalogue.
const DATA = [
  { value: "a", label: "A" },
  { value: "b", label: "B" },
];

// the components built on ASelect give the props of the virtual list to ASelect
describe("props of the virtual list in the components built on ASelect", () => {
  const wrappers = [];

  afterEach(() => {
    wrappers.splice(0).forEach(wrapper => wrapper.unmount());
    document.body.innerHTML = "";
  });

  const mountComponent = (component, props) => {
    const wrapper = mount(component, {
      props: {
        id: "field",
        label: "Field",
        ...props,
      },
      attachTo: document.body,
    });
    wrappers.push(wrapper);
    return wrapper;
  };

  const getSelectProps = wrapper => {
    const PROPS = wrapper.findComponent(ASelect).props();
    return {
      isVirtual: PROPS.isVirtual,
      virtualItemSize: PROPS.virtualItemSize,
      virtualMinItems: PROPS.virtualMinItems,
      virtualOverscan: PROPS.virtualOverscan,
    };
  };

  it.each([
    ["ASelectIcon", ASelectIcon, {}],
    ["ASelectStyle", ASelectStyle, { data: DATA }],
    ["AMultiselectOrdered", AMultiselectOrdered, { data: DATA, modelValue: [] }],
  ])("%s", (_, component, props) => {
    const wrapper = mountComponent(component, { ...props, ...VIRTUAL_PROPS });

    expect(getSelectProps(wrapper)).toEqual(VIRTUAL_PROPS);
  });

  it.each([
    ["ASelectIcon", ASelectIcon, {}],
    ["ASelectStyle", ASelectStyle, { data: DATA }],
    ["AMultiselectOrdered", AMultiselectOrdered, { data: DATA, modelValue: [] }],
  ])("%s: without the props the virtual list is off", (_, component, props) => {
    const wrapper = mountComponent(component, props);

    expect(getSelectProps(wrapper)).toEqual({
      isVirtual: false,
      virtualItemSize: undefined,
      virtualMinItems: 100,
      virtualOverscan: 5,
    });
  });
});
