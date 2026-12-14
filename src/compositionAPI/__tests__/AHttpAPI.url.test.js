import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  API_CONFIG,
  getUrlParams,
  setUrlForArray,
  setUrlWithParams,
} from "../AHttpAPI";

describe("setUrlForArray", () => {
  it("an empty array gives the url as it is", () => {
    expect(setUrlForArray({ array: [], url: "a=1", id: "x" })).toBe("a=1");
    expect(setUrlForArray({ array: [], url: undefined, id: "x" })).toBeUndefined();
  });

  it("a normal key: one parameter for each value", () => {
    expect(setUrlForArray({ array: [1, 2, 3], url: "", id: "id" })).toBe("id=1&id=2&id=3");
  });

  it("a normal key is added to the existing parameters", () => {
    expect(setUrlForArray({ array: [1, 2], url: "a=1", id: "id" })).toBe("a=1&id=1&id=2");
  });

  it.each(["fields", "ordering"])("%s: the values separated by a comma", id => {
    expect(setUrlForArray({ array: ["a", "b"], url: "", id })).toBe(`${ id }=a,b`);
  });

  it("fields is added to the existing parameters", () => {
    expect(setUrlForArray({ array: ["a", "b"], url: "x=1", id: "fields" })).toBe("x=1&fields=a,b");
  });

  it("without url", () => {
    expect(setUrlForArray({ array: ["a"], id: "id" })).toBe("id=a");
  });

  it("encodes keys and values, the comma of fields and ordering stays a separator", () => {
    expect(setUrlForArray({ array: ["R&D", "a b"], url: "", id: "tag[]" })).toBe("tag%5B%5D=R%26D&tag%5B%5D=a%20b");
    expect(setUrlForArray({ array: ["-name", "a,b"], url: "", id: "ordering" })).toBe("ordering=-name,a%2Cb");
  });
});

describe("setUrlWithParams", () => {
  afterEach(() => {
    API_CONFIG.value.setUrlForArray = setUrlForArray;
  });

  it("without params the url stays", () => {
    expect(setUrlWithParams({ url: "items", params: {} })).toBe("items");
    expect(setUrlWithParams({ url: "items" })).toBe("items");
  });

  it("without url and without params an empty string", () => {
    expect(setUrlWithParams({})).toBe("");
  });

  it("simple params after a question mark", () => {
    expect(setUrlWithParams({ url: "items", params: { page: 2, q: "a" } })).toBe("items?page=2&q=a");
  });

  it("an url with a question mark gets &", () => {
    expect(setUrlWithParams({ url: "items?x=1", params: { page: 2 } })).toBe("items?x=1&page=2");
  });

  it("without url only the params", () => {
    expect(setUrlWithParams({ params: { page: 2, q: "a" } })).toBe("page=2&q=a");
  });

  it("null and undefined are skipped, 0 and false and an empty string stay", () => {
    expect(setUrlWithParams({ url: "i", params: { a: null, b: undefined, c: 0, d: false, e: "" } })).toBe("i?c=0&d=false&e=");
  });

  it("an array", () => {
    expect(setUrlWithParams({ url: "i", params: { id: [1, 2] } })).toBe("i?id=1&id=2");
    expect(setUrlWithParams({ url: "i", params: { fields: ["a", "b"] } })).toBe("i?fields=a,b");
  });

  it("an empty array adds nothing", () => {
    expect(setUrlWithParams({ url: "i", params: { id: [], q: "a" } })).toBe("i?q=a");
  });

  it("an object: the keys of the object are the parameters, empty values are skipped", () => {
    expect(setUrlWithParams({ url: "i", params: { filter: { a: 1, b: "", c: 0, d: "x" } } })).toBe("i?a=1&d=x");
  });

  it("mixed params keep their order", () => {
    expect(setUrlWithParams({ url: "i", params: { a: 1, list: [1, 2], o: { k: "v" }, z: 3 } })).toBe("i?a=1&list=1&list=2&k=v&z=3");
  });

  it("encodes keys and values so that user input stays one parameter", () => {
    const QUERY = setUrlWithParams({ url: "items/", params: { search: "R&D", q: "C#", x: "x+z", limit: 25, "a b": "ä/?=" } });

    expect(QUERY).toBe("items/?search=R%26D&q=C%23&x=x%2Bz&limit=25&a%20b=%C3%A4%2F%3F%3D");
    expect(Object.fromEntries(new URL(QUERY, "http://h/").searchParams)).toEqual({
      search: "R&D",
      q: "C#",
      x: "x+z",
      limit: "25",
      "a b": "ä/?=",
    });
  });

  it("encodes the keys and values of an object", () => {
    expect(setUrlWithParams({ url: "i", params: { filter: { "k&": "v#" } } })).toBe("i?k%26=v%23");
  });

  it("the setUrlForArray of API_CONFIG is used", () => {
    API_CONFIG.value.setUrlForArray = vi.fn(({ id, array, url }) => `${ url }${ url ? "&" : "" }${ id }[]=${ array.join("|") }`);
    expect(setUrlWithParams({ url: "i", params: { id: [1, 2], q: "a" } })).toBe("i?id[]=1|2&q=a");
    expect(API_CONFIG.value.setUrlForArray).toHaveBeenCalledWith({ id: "id", array: [1, 2], url: "" });
  });
});

describe("getUrlParams", () => {
  afterEach(() => {
    window.history.pushState({}, "", "/");
    vi.restoreAllMocks();
  });

  it("reads window.location.search without an url", () => {
    window.history.pushState({}, "", "/page?a=1&b=two");
    expect(getUrlParams()).toEqual({ a: "1", b: "two" });
  });

  it("an empty search gives an empty object", () => {
    window.history.pushState({}, "", "/page");
    expect(getUrlParams()).toEqual({});
  });

  it("an explicit url wins over the location", () => {
    window.history.pushState({}, "", "/page?a=1");
    expect(getUrlParams({ url: "x=9" })).toEqual({ x: "9" });
  });

  it("an array in the url as JSON", () => {
    expect(getUrlParams({ url: `ids=["u1","u2"]` })).toEqual({ ids: ["u1", "u2"] });
  });

  it("an array in the url as an encoded JSON", () => {
    expect(getUrlParams({ url: "ids=%5B%22u1%22%2C%22u2%22%5D" })).toEqual({ ids: ["u1", "u2"] });
  });

  it("an array with one value in the encoded form", () => {
    expect(getUrlParams({ url: "doc_type1=%5B%22uuid1%22%5D" })).toEqual({ doc_type1: ["uuid1"] });
  });

  it("a part without a value or with several = is ignored", () => {
    expect(getUrlParams({ url: "a&b=1&c=2=3&d=4" })).toEqual({ b: "1", d: "4" });
  });

  it("a repeated key becomes an array", () => {
    expect(getUrlParams({ url: "x=1&x=2&x=3" })).toEqual({ x: ["1", "2", "3"] });
  });

  it("an encoded url is decoded", () => {
    expect(getUrlParams({ url: "q=a%20b" })).toEqual({ q: "a b" });
  });

  it("a wrong encoding does not throw and is logged", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(getUrlParams({ url: "q=%E0%A4%A" })).toEqual({ q: "%E0%A4%A" });
    expect(error).toHaveBeenCalledTimes(1);
  });

  it("allCommasToArray with a single value and without commas", () => {
    expect(getUrlParams({ url: "a=x&b=1,2", allCommasToArray: true })).toEqual({ a: "x", b: ["1", "2"] });
  });

  it("keysCommaToArray only for the keys of the list", () => {
    expect(getUrlParams({ url: "a=1,2&b=3,4", keysCommaToArray: ["b"] })).toEqual({ a: "1,2", b: ["3", "4"] });
  });
});
