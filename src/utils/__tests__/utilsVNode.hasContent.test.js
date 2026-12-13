import {
  createCommentVNode,
  createTextVNode,
  Fragment,
  h,
} from "vue";
import {
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  hasContent,
} from "../utilsVNode";

describe("hasContent", () => {
  it.each([undefined, null])("treats missing slot nodes (%s) as empty", nodes => {
    expect(hasContent(nodes)).toBeFalsy();
  });

  it("returns false for an empty node array", () => {
    expect(hasContent([])).toBe(false);
  });

  it("ignores comments even when their text is not empty", () => {
    expect(hasContent([createCommentVNode("v-if"), createCommentVNode("Hidden content")])).toBe(false);
  });

  it.each(["", " ", "\n\t\r", " \u00a0 "])("ignores empty or whitespace-only text: %j", text => {
    expect(hasContent([createTextVNode(text)])).toBe(false);
  });

  it.each(["Content", "  Content  ", "0"])("recognizes meaningful text: %j", text => {
    expect(hasContent([createTextVNode(text)])).toBe(true);
  });

  it("recognizes element nodes with no text", () => {
    expect(hasContent([h("div")])).toBe(true);
    expect(hasContent([h("img", { src: "avatar.png", alt: "Avatar" })])).toBe(true);
  });

  it("recognizes component nodes without rendering them", () => {
    const render = vi.fn(() => h("span", "Component content"));
    const component = { name: "TestContent", render };

    expect(hasContent([h(component)])).toBe(true);
    expect(render).not.toHaveBeenCalled();
  });

  it("ignores fragments with missing or empty children", () => {
    expect(hasContent([h(Fragment)])).toBe(false);
    expect(hasContent([h(Fragment, null, [])])).toBe(false);
  });

  it("ignores nested fragments containing only comments and whitespace", () => {
    const nodes = [h(Fragment, null, [
      createCommentVNode("v-if"),
      h(Fragment, null, [createTextVNode(" \n "), h(Fragment, null, [])]),
    ])];

    expect(hasContent(nodes)).toBe(false);
  });

  it.each([
    ["text", () => createTextVNode("Nested content")],
    ["element", () => h("button", { type: "button" }, "Action")],
  ])("finds a meaningful %s inside nested fragments", (name, createContent) => {
    const nodes = [h(Fragment, null, [
      createTextVNode(" "),
      h(Fragment, null, [createCommentVNode("v-if"), createContent()]),
    ])];

    expect(hasContent(nodes)).toBe(true);
  });

  it("finds content after empty nodes and fragments", () => {
    const nodes = [
      createCommentVNode("v-if"),
      createTextVNode("\n"),
      h(Fragment, null, [createCommentVNode()]),
      h("span", "Content"),
      createTextVNode(" "),
    ];

    expect(hasContent(nodes)).toBe(true);
  });

  it("preserves the input arrays and node references", () => {
    const fragment = h(Fragment, null, [createCommentVNode(), h("span", "Content")]);
    const children = Object.freeze(fragment.children);
    const nodes = Object.freeze([fragment]);

    expect(hasContent(nodes)).toBe(true);
    expect(nodes[0]).toBe(fragment);
    expect(fragment.children).toBe(children);
    expect(children).toHaveLength(2);
  });
});
