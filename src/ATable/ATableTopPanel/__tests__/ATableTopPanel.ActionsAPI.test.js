import {
  createApp,
  ref,
} from "vue";
import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import ActionsAPI from "../compositionAPI/ActionsAPI";

const confirm = vi.hoisted(() => ({
  changeConfirmOptions: vi.fn(),
  closeConfirm: vi.fn(),
  openConfirm: vi.fn(),
}));

vi.mock("../../../compositionAPI/AConfirmAPI", () => ({
  default: () => confirm,
}));

const setupActions = callback => {
  const emit = vi.fn();
  let api;
  const app = createApp({
    setup() {
      api = ActionsAPI({
        areAllRowsSelected: false,
        closeMultipleActionsActive: () => {},
        multipleActions: [],
        selectedRows: [{ id: 1 }],
        tableActions: [],
      }, { emit });
      return () => null;
    },
  });
  app.provide("tableId", ref("table"));
  app.provide("currentMultipleActions", ref({ text: "Do", isConfirm: true, callback }));
  app.provide("rowsLocalAll", ref([{ id: 1 }]));
  app.mount(document.createElement("div"));
  api.onOpenModalMultipleActions();
  const { save } = confirm.openConfirm.mock.calls.at(-1)[0];
  return { emit, save };
};

describe("ATableTopPanel ActionsAPI confirm of a multiple action", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("opens the confirm with the count of the selected rows", () => {
    setupActions(() => {});

    expect(confirm.openConfirm.mock.calls[0][0].extra.selectedRows).toBe(1);
  });

  it("runs the callback once on a double click and closes the confirm after it", async() => {
    let resolveCallback;
    const callback = vi.fn(() => new Promise(resolve => {
      resolveCallback = resolve;
    }));
    const { emit, save } = setupActions(callback);

    const FIRST = save();
    save();
    expect(callback).toHaveBeenCalledOnce();
    expect(confirm.changeConfirmOptions).toHaveBeenCalledWith({ disabledSave: true, loading: true });
    expect(confirm.closeConfirm).not.toHaveBeenCalled();

    resolveCallback();
    await FIRST;

    expect(confirm.closeConfirm).toHaveBeenCalledOnce();
    expect(emit).toHaveBeenCalledWith("toggleMultipleActionsActive", expect.anything());
    expect(callback.mock.calls[0][0]).toMatchObject({ rows: [{ id: 1 }], id: "table_btn_multiple" });
  });

  it("keeps the confirm open and enables it again when the callback fails", async() => {
    const callback = vi.fn().mockRejectedValue(new Error("fail"));
    const { save } = setupActions(callback);

    await expect(save()).rejects.toThrow("fail");

    expect(confirm.closeConfirm).not.toHaveBeenCalled();
    expect(confirm.changeConfirmOptions).toHaveBeenLastCalledWith({ disabledSave: false, loading: false });

    // a retry is possible
    await expect(save()).rejects.toThrow("fail");
    expect(callback).toHaveBeenCalledTimes(2);
  });
});
