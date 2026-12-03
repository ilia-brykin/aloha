import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

let axiosCreate;
let instance;

const loadApi = () => {
  vi.resetModules();
  instance = vi.fn(() => Promise.resolve({ status: 200, data: { ok: true } }));
  axiosCreate = vi.fn(() => instance);
  vi.doMock("axios", () => ({ default: { create: axiosCreate } }));
  return import("../AHttpAPI");
};

describe("AHttpAPI: axios is created at the first request", () => {
  beforeEach(() => {
    vi.doUnmock("axios");
  });

  it("does not create the client when the module is loaded or configured", async() => {
    const API = await loadApi();
    API.create({ axiosCreateOptions: { timeout: 5 } });
    API.setBaseUrl({ baseUrl: "/x/" });
    expect(axiosCreate).not.toHaveBeenCalled();
  });

  it("creates the client once with the saved options and reuses it", async() => {
    const API = await loadApi();
    API.create({ axiosCreateOptions: { timeout: 5, withCredentials: true } });
    await API.getHttp({ url: "a" });
    await API.getHttp({ url: "b" });
    expect(axiosCreate).toHaveBeenCalledTimes(1);
    expect(axiosCreate).toHaveBeenCalledWith({ timeout: 5, withCredentials: true });
    expect(instance).toHaveBeenCalledTimes(2);
  });

  it("two parallel first requests create one client", async() => {
    const API = await loadApi();
    await Promise.all([API.getHttp({ url: "a" }), API.getHttp({ url: "b" })]);
    expect(axiosCreate).toHaveBeenCalledTimes(1);
  });

  it("create() after a request makes a new client with the new options", async() => {
    const API = await loadApi();
    await API.getHttp({ url: "a" });
    API.create({ axiosCreateOptions: { timeout: 9 } });
    await API.getHttp({ url: "b" });
    expect(axiosCreate).toHaveBeenCalledTimes(2);
    expect(axiosCreate).toHaveBeenLastCalledWith({ timeout: 9 });
  });

  it("sends the request with the base url, the headers, the method and the data", async() => {
    const API = await loadApi();
    API.setBaseUrl({ baseUrl: "/api/" });
    API.setHeaderParams({ headerParams: { "X-A": "1" } });
    await API.postHttp({ url: "items", data: { n: 1 }, headerParams: { "X-B": "2" } });
    expect(instance).toHaveBeenCalledWith(expect.objectContaining({
      method: "post",
      url: "/api/items",
      data: { n: 1 },
      headers: { "X-A": "1", "X-B": "2" },
      responseType: "json",
    }));
  });

  it("resolves with the data, with the whole response when fullResponse is set", async() => {
    const API = await loadApi();
    expect(await API.getHttp({ url: "a" })).toEqual({ ok: true });
    expect(await API.getHttp({ url: "a", fullResponse: true })).toEqual({ status: 200, data: { ok: true } });
  });

  it("getListHttp returns the results of a paged answer", async() => {
    const API = await loadApi();
    instance.mockResolvedValueOnce({ status: 200, data: { results: [1, 2] } });
    expect(await API.getListHttp({ url: "a" })).toEqual([1, 2]);
  });

  it("an error goes to the error callback of the status, which gets the client", async() => {
    const API = await loadApi();
    const callback = vi.fn(() => true);
    API.setErrorCallbacks({ errorCallbacks: { 401: callback } });
    instance.mockRejectedValueOnce({ response: { status: 401, data: "no" } });
    await expect(API.getHttp({ url: "a" })).rejects.toEqual({ status: 401, data: "no" });
    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback.mock.calls[0][0].client.value).toBe(instance);
  });

  it("the callback can repeat the request with the client", async() => {
    const API = await loadApi();
    API.setErrorCallbacks({
      errorCallbacks: {
        401: ({ client, resolve }) => {
          client.value({ method: "get", url: "/retry" }).then(response => resolve(response.data));
          return false;
        },
      },
    });
    instance.mockRejectedValueOnce({ response: { status: 401 } });
    expect(await API.getHttp({ url: "a" })).toEqual({ ok: true });
    expect(instance).toHaveBeenLastCalledWith({ method: "get", url: "/retry" });
  });

  it("a canceled request is rejected with the error itself", async() => {
    const API = await loadApi();
    const ERROR = { code: "ERR_CANCELED" };
    instance.mockRejectedValueOnce(ERROR);
    await expect(API.getHttp({ url: "a" })).rejects.toBe(ERROR);
  });

  it("ignoreErrorHandler rejects with the response without the callbacks", async() => {
    const API = await loadApi();
    const callback = vi.fn();
    API.setErrorCallbacks({ errorCallbacks: { all: callback } });
    instance.mockRejectedValueOnce({ response: { status: 500 } });
    await expect(API.getHttp({ url: "a", ignoreErrorHandler: true })).rejects.toEqual({ status: 500 });
    expect(callback).not.toHaveBeenCalled();
  });

  it("apiSaveId returns the saved data without a second request", async() => {
    const API = await loadApi();
    await API.getHttp({ url: "a", apiSaveId: "id1" });
    await API.getHttp({ url: "a", apiSaveId: "id1" });
    expect(instance).toHaveBeenCalledTimes(1);
  });
});
