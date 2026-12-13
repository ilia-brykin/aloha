import {
  Comment,
  Fragment,
  Text,
} from "vue";

// Checks normalized slot nodes, ignoring comments, empty fragments and whitespace.
export function hasContent(nodes) {
  return nodes?.some(node => {
    if (node.type === Comment) {
      return false;
    }
    if (node.type === Fragment) {
      return hasContent(node.children);
    }
    return node.type !== Text || !!node.children?.trim();
  });
}
