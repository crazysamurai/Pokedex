import { test, expect } from "vitest";
import { Cache } from "./pokecache.js";

test.concurrent.each([
  {
    key: "test_link_1",
    value: "test_data_1",
    interval: 500,
  },
  {
    key: "test_link_1",
    value: "test_data_1",
    interval: 1000,
  },
  {
    key: "test_link_1",
    value: "test_data_1",
    interval: 1500,
  },
])("test caching with intervals", async ({ key, value, interval }) => {
  const cache = new Cache(interval);
  cache.add<string>(key, value);
  const cached = cache.get<string>(key);
  expect(cached?.val).toBe(value);

  //check cache auto removing old data

  const removed = await new Promise(resolve => {
    setTimeout(resolve, interval * 3)
  })
  expect(removed).toBe(undefined);
  cache.stopReapLoop();
})
