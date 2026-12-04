import {
  ref,
} from "vue";
import {
  describe,
  expect,
  it,
  vi,
} from "vitest";

import PreviewRightResizeAPI from "../PreviewRightResizeAPI";

globalThis.ResizeObserver = globalThis.ResizeObserver || class {
  observe() {
  } unobserve() {
  }
};

describe("PreviewRightResizeAPI", () => {
  it("does not throw if aTableRef and previewRef are null", () => {
    const api = PreviewRightResizeAPI({}, { emit: vi.fn() }, {
      aTableRef: ref(null),
      tableGrandparentRef: ref(null),
    });
    expect(() => api.mousedownResizePreviewRight({ clientWidth: 1000 })).not.toThrow();
    expect(() => api.mousemoveResizePreviewRight({ clientX: 500, previewRef: null })).not.toThrow();
    expect(() => api.togglePreviewResize({ previewRef: null, isOpen: true })).not.toThrow();
    expect(() => api.togglePreviewResize({ previewRef: null, isOpen: false })).not.toThrow();
  });
});
