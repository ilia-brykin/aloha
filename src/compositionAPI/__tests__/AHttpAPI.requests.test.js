import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

let instance;

const loadApi = async() => {
  vi.resetModules();
  instance = vi.fn(() => Promise.resolve({ status: 200, data: { ok: true } }));
  vi.doMock("axios", () => ({ default: { create: () => instance } }));
  const API = await import("../AHttpAPI");
  const Plugin = (await import("../../plugins/AHttpPlugin")).default;
  return { API, Plugin };
};

// A request that stays open until the test finishes it
const pending = () => {
  let finish;
  let fail;
  instance.mockImplementationOnce(() => new Promise((resolve, reject) => {
    finish = resolve;
    fail = reject;
  }));
  return { finish: data => finish({ status: 200, data }), fail: error => fail(error) };
};

const lastConfig = () => instance.mock.calls[instance.mock.calls.length - 1][0];

describe("AHttpAPI: methods and urls", () => {
  let API;

  beforeEach(async() => {
    ({ API } = await loadApi());
  });

  it.each([
    ["getHttp", "get"],
    ["getListHttp", "get"],
    ["getOptionsHttp", "options"],
    ["postHttp", "post"],
    ["putHttp", "put"],
    ["patchHttp", "patch"],
    ["deleteHttp", "delete"],
  ])("%s sends %s", async(name, method) => {
    await API[name]({ url: "items" });
    expect(lastConfig().method).toBe(method);
  });

  it("the functions are also in the default export", () => {
    const FUNCTIONS = API.default();
    ["abortHttp", "clearAllApiSaved", "clearApiSaved", "deleteHttp", "getHttp", "getListHttp", "getOptionsHttp", "patchHttp", "postHttp", "putHttp"].forEach(name => {
      expect(typeof FUNCTIONS[name]).toBe("function");
    });
  });

  it("the default base url is /api/", async() => {
    await API.getHttp({ url: "items" });
    expect(lastConfig().url).toBe("/api/items");
  });

  it("two slashes are collapsed, the protocol stays", async() => {
    API.setBaseUrl({ baseUrl: "/api/" });
    await API.getHttp({ url: "/items//1" });
    expect(lastConfig().url).toBe("/api/items/1");
    await API.getHttp({ url: "items", urlBase: "https://other.test/v1/" });
    expect(lastConfig().url).toBe("https://other.test/v1/items");
  });

  it("urlBase replaces the base url, an empty urlBase too", async() => {
    await API.getHttp({ url: "items", urlBase: "/other/" });
    expect(lastConfig().url).toBe("/other/items");
    await API.getHttp({ url: "/absolute/items", urlBase: "" });
    expect(lastConfig().url).toBe("/absolute/items");
  });

  it("null urlBase means the base url", async() => {
    API.setBaseUrl({ baseUrl: "/base/" });
    await API.getHttp({ url: "items", urlBase: null });
    expect(lastConfig().url).toBe("/base/items");
  });

  it("setBaseUrl without an argument sets an empty base url", async() => {
    API.setBaseUrl({});
    await API.getHttp({ url: "items" });
    expect(lastConfig().url).toBe("items");
  });

  it("urlParams are added to the url", async() => {
    await API.getHttp({ url: "items", urlParams: { page: 2, ids: [1, 2], fields: ["a", "b"] } });
    expect(lastConfig().url).toBe("/api/items?page=2&ids=1&ids=2&fields=a,b");
  });

  it("responseType, data and headers", async() => {
    API.setHeaderParams({ headerParams: { Authorization: "t", "X-Same": "global" } });
    await API.postHttp({ url: "f", data: { a: 1 }, responseType: "blob", headerParams: { "X-Same": "local" } });
    expect(lastConfig()).toMatchObject({
      data: { a: 1 },
      responseType: "blob",
      headers: { Authorization: "t", "X-Same": "local" },
    });
  });

  it("setHeaderParams without an argument clears the headers", async() => {
    API.setHeaderParams({ headerParams: { A: "1" } });
    API.setHeaderParams();
    await API.getHttp({ url: "i" });
    expect(lastConfig().headers).toEqual({});
  });

  it("getListHttp: an array, results of a paged answer, or an empty list", async() => {
    instance.mockResolvedValueOnce({ data: [1, 2] });
    expect(await API.getListHttp({ url: "i" })).toEqual([1, 2]);
    instance.mockResolvedValueOnce({ data: { results: [3] } });
    expect(await API.getListHttp({ url: "i" })).toEqual([3]);
    instance.mockResolvedValueOnce({ data: { count: 0 } });
    expect(await API.getListHttp({ url: "i" })).toEqual([]);
  });

  it("getHttp gives the data as it is, also a list", async() => {
    instance.mockResolvedValueOnce({ data: { results: [3] } });
    expect(await API.getHttp({ url: "i" })).toEqual({ results: [3] });
  });

  it("keyId: the data by the key", async() => {
    instance.mockResolvedValueOnce({ data: [{ id: "a", n: 1 }, { id: "b", n: 2 }] });
    expect(await API.getListHttp({ url: "i", keyId: "id" })).toEqual({ a: { id: "a", n: 1 }, b: { id: "b", n: 2 } });
  });
});

describe("AHttpAPI: saved requests (apiSaveId)", () => {
  let API;

  beforeEach(async() => {
    ({ API } = await loadApi());
  });

  it("the second call gets the saved data without a request", async() => {
    expect(await API.getHttp({ url: "i", apiSaveId: "s1" })).toEqual({ ok: true });
    expect(await API.getHttp({ url: "i", apiSaveId: "s1" })).toEqual({ ok: true });
    expect(instance).toHaveBeenCalledTimes(1);
  });

  it("two calls at the same time share one request", async() => {
    const request = pending();
    const first = API.getHttp({ url: "i", apiSaveId: "s1" });
    const second = API.getHttp({ url: "i", apiSaveId: "s1" });
    await vi.waitFor(() => expect(instance).toHaveBeenCalledTimes(1));
    request.finish({ n: 1 });
    expect(await first).toEqual({ n: 1 });
    expect(await second).toEqual({ n: 1 });
    expect(instance).toHaveBeenCalledTimes(1);
  });

  it("different ids make different requests", async() => {
    await API.getHttp({ url: "i", apiSaveId: "a" });
    await API.getHttp({ url: "i", apiSaveId: "b" });
    expect(instance).toHaveBeenCalledTimes(2);
  });

  it("the saved list can be asked with a keyId", async() => {
    instance.mockResolvedValueOnce({ data: [{ id: "a" }, { id: "b" }] });
    await API.getListHttp({ url: "i", apiSaveId: "s1" });
    expect(await API.getListHttp({ url: "i", apiSaveId: "s1", keyId: "id" })).toEqual({ a: { id: "a" }, b: { id: "b" } });
    expect(await API.getListHttp({ url: "i", apiSaveId: "s1", keyId: "id" })).toEqual({ a: { id: "a" }, b: { id: "b" } });
    expect(instance).toHaveBeenCalledTimes(1);
  });

  it("clearApiSaved makes the next call send a request again", async() => {
    await API.getHttp({ url: "i", apiSaveId: "s1" });
    await API.getHttp({ url: "i", apiSaveId: "s2" });
    API.clearApiSaved({ apiSaveId: "s1" });
    await API.getHttp({ url: "i", apiSaveId: "s1" });
    await API.getHttp({ url: "i", apiSaveId: "s2" });
    expect(instance).toHaveBeenCalledTimes(3);
  });

  it("clearApiSaved of an unknown id does nothing", () => {
    expect(() => API.clearApiSaved({ apiSaveId: "unknown" })).not.toThrow();
  });

  it("clearAllApiSaved clears everything", async() => {
    await API.getHttp({ url: "i", apiSaveId: "s1" });
    await API.getHttp({ url: "i", apiSaveId: "s2" });
    API.clearAllApiSaved();
    await API.getHttp({ url: "i", apiSaveId: "s1" });
    await API.getHttp({ url: "i", apiSaveId: "s2" });
    expect(instance).toHaveBeenCalledTimes(4);
  });
});

describe("AHttpAPI: errors", () => {
  let API;

  beforeEach(async() => {
    ({ API } = await loadApi());
  });

  it("an error without callbacks is rejected with the response", async() => {
    instance.mockRejectedValueOnce({ response: { status: 500, data: "x" } });
    await expect(API.getHttp({ url: "i" })).rejects.toEqual({ status: 500, data: "x" });
  });

  it("a network error without a response is rejected with undefined", async() => {
    instance.mockRejectedValueOnce(new Error("Network Error"));
    await expect(API.getHttp({ url: "i" })).rejects.toBeUndefined();
  });

  it("the callback of the status wins over the callback all", async() => {
    const byStatus = vi.fn(() => true);
    const all = vi.fn(() => true);
    API.setErrorCallbacks({ errorCallbacks: { 404: byStatus, all } });
    instance.mockRejectedValueOnce({ response: { status: 404 } });
    await expect(API.getHttp({ url: "i" })).rejects.toEqual({ status: 404 });
    expect(byStatus).toHaveBeenCalledTimes(1);
    expect(all).not.toHaveBeenCalled();
  });

  it("the callback all is used for the other statuses", async() => {
    const all = vi.fn(() => true);
    API.setErrorCallbacks({ errorCallbacks: { 404: vi.fn(), all } });
    instance.mockRejectedValueOnce({ response: { status: 500 } });
    await expect(API.getHttp({ url: "i" })).rejects.toEqual({ status: 500 });
    expect(all).toHaveBeenCalledTimes(1);
  });

  it("the callback gets error, showError, client, resolve and reject", async() => {
    const callback = vi.fn(() => true);
    API.setErrorCallbacks({ errorCallbacks: { 400: callback } });
    instance.mockRejectedValueOnce({ response: { status: 400, data: "bad" } });
    await expect(API.getHttp({ url: "i", showError: true })).rejects.toBeDefined();
    const ARGS = callback.mock.calls[0][0];
    expect(ARGS.error).toEqual({ status: 400, data: "bad" });
    expect(ARGS.showError).toBe(true);
    expect(typeof ARGS.resolve).toBe("function");
    expect(typeof ARGS.reject).toBe("function");
    expect(ARGS.client.value).toBe(instance);
  });

  it("a callback that returns false decides itself: it can resolve", async() => {
    API.setErrorCallbacks({ errorCallbacks: { 409: ({ resolve }) => {
      resolve("handled");
      return false;
    } } });
    instance.mockRejectedValueOnce({ response: { status: 409 } });
    expect(await API.getHttp({ url: "i" })).toBe("handled");
  });

  it("a callback that returns false can reject with its own value", async() => {
    API.setErrorCallbacks({ errorCallbacks: { 409: ({ reject }) => {
      reject("own");
      return false;
    } } });
    instance.mockRejectedValueOnce({ response: { status: 409 } });
    await expect(API.getHttp({ url: "i" })).rejects.toBe("own");
  });

  it("ignoreErrorHandler=true skips the callbacks", async() => {
    const all = vi.fn(() => true);
    API.setErrorCallbacks({ errorCallbacks: { all } });
    instance.mockRejectedValueOnce({ response: { status: 500 } });
    await expect(API.getHttp({ url: "i", ignoreErrorHandler: true })).rejects.toEqual({ status: 500 });
    expect(all).not.toHaveBeenCalled();
  });

  it("ignoreErrorHandler as a function: true rejects with the response and gets the error and the options", async() => {
    const handler = vi.fn(() => true);
    instance.mockRejectedValueOnce({ response: { status: 422 } });
    await expect(API.getHttp({ url: "i", showError: true, ignoreErrorHandler: handler })).rejects.toEqual({ status: 422 });
    expect(handler).toHaveBeenCalledWith(expect.objectContaining({ error: { status: 422 }, showError: true }));
  });

  it("an error with the code ERR_CANCELED is rejected as it is without the callbacks", async() => {
    const all = vi.fn(() => true);
    API.setErrorCallbacks({ errorCallbacks: { all } });
    const ERROR = { code: "ERR_CANCELED", response: { status: 0 } };
    instance.mockRejectedValueOnce(ERROR);
    await expect(API.getHttp({ url: "i" })).rejects.toBe(ERROR);
    expect(all).not.toHaveBeenCalled();
  });

  it("setErrorCallbacks without an argument removes the callbacks", async() => {
    const all = vi.fn(() => true);
    API.setErrorCallbacks({ errorCallbacks: { all } });
    API.setErrorCallbacks({});
    instance.mockRejectedValueOnce({ response: { status: 500 } });
    await expect(API.getHttp({ url: "i" })).rejects.toEqual({ status: 500 });
    expect(all).not.toHaveBeenCalled();
  });

  it("a failed request with an apiSaveId is not saved with data", async() => {
    instance.mockRejectedValueOnce({ response: { status: 500 } });
    await expect(API.getHttp({ url: "i", apiSaveId: "s1" })).rejects.toBeDefined();
    expect(instance).toHaveBeenCalledTimes(1);
  });
});

describe("AHttpAPI: abort", () => {
  let API;

  beforeEach(async() => {
    ({ API } = await loadApi());
  });

  it("every request has a signal that is not aborted", async() => {
    await API.getHttp({ url: "i" });
    expect(lastConfig().signal).toBeInstanceOf(AbortSignal);
    expect(lastConfig().signal.aborted).toBe(false);
  });

  it("abortable=false has no signal", async() => {
    await API.getHttp({ url: "i", abortable: false });
    expect(lastConfig().signal).toBeUndefined();
  });

  it("abortHttp({ abortGroup }) aborts the requests of the group only", async() => {
    const A = pending();
    const B = pending();
    const a = API.getHttp({ url: "a", abortGroup: "g1" });
    const b = API.getHttp({ url: "b", abortGroup: "g2" });
    await vi.waitFor(() => expect(instance).toHaveBeenCalledTimes(2));
    const [signalA, signalB] = instance.mock.calls.map(call => call[0].signal);
    API.abortHttp({ abortGroup: "g1" });
    expect([signalA.aborted, signalB.aborted]).toEqual([true, false]);
    A.finish({});
    B.finish({});
    await Promise.all([a, b]);
  });

  it("abortHttp({ abortGroup: [..] }) aborts several groups", async() => {
    const A = pending();
    const B = pending();
    const C = pending();
    const calls = [
      API.getHttp({ url: "a", abortGroup: "g1" }),
      API.getHttp({ url: "b", abortGroup: "g2" }),
      API.getHttp({ url: "c", abortGroup: "g3" }),
    ];
    await vi.waitFor(() => expect(instance).toHaveBeenCalledTimes(3));
    const signals = instance.mock.calls.map(call => call[0].signal);
    API.abortHttp({ abortGroup: ["g1", "g3"] });
    expect(signals.map(signal => signal.aborted)).toEqual([true, false, true]);
    [A, B, C].forEach(request => request.finish({}));
    await Promise.all(calls);
  });

  it("abortHttp({ all: true }) aborts everything", async() => {
    const A = pending();
    const B = pending();
    const calls = [API.getHttp({ url: "a", abortGroup: "g1" }), API.getHttp({ url: "b", abortGroup: "g2" })];
    await vi.waitFor(() => expect(instance).toHaveBeenCalledTimes(2));
    const signals = instance.mock.calls.map(call => call[0].signal);
    API.abortHttp({ all: true });
    expect(signals.map(signal => signal.aborted)).toEqual([true, true]);
    A.finish({});
    B.finish({});
    await Promise.all(calls);
  });

  it("excludeAbortGroup keeps these groups with all", async() => {
    const A = pending();
    const B = pending();
    const calls = [API.getHttp({ url: "a", abortGroup: "g1" }), API.getHttp({ url: "b", abortGroup: "g2" })];
    await vi.waitFor(() => expect(instance).toHaveBeenCalledTimes(2));
    const signals = instance.mock.calls.map(call => call[0].signal);
    API.abortHttp({ all: true, excludeAbortGroup: "g2" });
    expect(signals.map(signal => signal.aborted)).toEqual([true, false]);
    A.finish({});
    B.finish({});
    await Promise.all(calls);
  });

  it("excludeAbortGroup as a list works for a group list", async() => {
    const A = pending();
    const B = pending();
    const calls = [API.getHttp({ url: "a", abortGroup: "g1" }), API.getHttp({ url: "b", abortGroup: "g2" })];
    await vi.waitFor(() => expect(instance).toHaveBeenCalledTimes(2));
    const signals = instance.mock.calls.map(call => call[0].signal);
    API.abortHttp({ abortGroup: ["g1", "g2"], excludeAbortGroup: ["g1"] });
    expect(signals.map(signal => signal.aborted)).toEqual([false, true]);
    A.finish({});
    B.finish({});
    await Promise.all(calls);
  });

  it("the requests of one group share the signal, a finished group gets a new one", async() => {
    const A = pending();
    const B = pending();
    const calls = [API.getHttp({ url: "a", abortGroup: "g" }), API.getHttp({ url: "b", abortGroup: "g" })];
    await vi.waitFor(() => expect(instance).toHaveBeenCalledTimes(2));
    const [first, second] = instance.mock.calls.map(call => call[0].signal);
    expect(first).toBe(second);
    A.finish({});
    B.finish({});
    await Promise.all(calls);
    await API.getHttp({ url: "c", abortGroup: "g" });
    expect(lastConfig().signal).not.toBe(first);
    expect(lastConfig().signal.aborted).toBe(false);
  });

  it("a group can be used again after abortHttp", async() => {
    const A = pending();
    const call = API.getHttp({ url: "a", abortGroup: "g" });
    await vi.waitFor(() => expect(instance).toHaveBeenCalledTimes(1));
    const signal = lastConfig().signal;
    API.abortHttp({ abortGroup: "g" });
    A.fail({ code: "ERR_CANCELED" });
    await expect(call).rejects.toEqual({ code: "ERR_CANCELED" });
    expect(signal.aborted).toBe(true);
    await API.getHttp({ url: "b", abortGroup: "g" });
    expect(lastConfig().signal.aborted).toBe(false);
  });

  it("abortHttp of an unknown group or without arguments does nothing", () => {
    expect(() => API.abortHttp({ abortGroup: "unknown" })).not.toThrow();
    expect(() => API.abortHttp({})).not.toThrow();
    expect(() => API.abortHttp({ abortGroup: 5 })).not.toThrow();
  });
});

describe("AHttpPlugin", () => {
  it("sets the base url, the headers, the callbacks, the options of axios and setUrlForArray", async() => {
    const { API, Plugin } = await loadApi();
    const axios = (await import("axios")).default;
    const createSpy = vi.spyOn(axios, "create");
    const all = vi.fn(() => true);
    const setUrlForArray = vi.fn(({ id, array }) => `${ id }=${ array.length }`);
    Plugin.install({}, {
      axiosCreateOptions: { timeout: 7 },
      baseUrl: "/v2/",
      errorCallbacks: { all },
      headerParams: { "X-A": "1" },
      setUrlForArray,
    });
    instance.mockRejectedValueOnce({ response: { status: 500 } });
    await expect(API.getHttp({ url: "i", urlParams: { id: [1, 2, 3] } })).rejects.toEqual({ status: 500 });
    expect(createSpy).toHaveBeenCalledWith({ timeout: 7 });
    expect(lastConfig()).toMatchObject({ url: "/v2/i?id=3", headers: { "X-A": "1" } });
    expect(all).toHaveBeenCalledTimes(1);
  });

  it("without options it keeps the defaults", async() => {
    const { API, Plugin } = await loadApi();
    Plugin.install({});
    await API.getHttp({ url: "i", urlParams: { id: [1, 2] } });
    expect(lastConfig()).toMatchObject({ url: "/api/i?id=1&id=2", headers: {} });
  });

  it("a setUrlForArray that is not a function is ignored", async() => {
    const { API, Plugin } = await loadApi();
    Plugin.install({}, { setUrlForArray: "no" });
    await API.getHttp({ url: "i", urlParams: { id: [1, 2] } });
    expect(lastConfig().url).toBe("/api/i?id=1&id=2");
  });
});
