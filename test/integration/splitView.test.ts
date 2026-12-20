import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { HintClientImpl } from "../../src/background/clients/HintClient";
import { HintActionFactory } from "../../src/background/hint/HintActionFactory";
import { OperatorRegistry } from "../../src/background/operators/OperatorRegistry";
import { CommandUseCase } from "../../src/background/usecases/CommandUseCase";
import { defaultJSONSettings } from "../../src/settings/default";
import { defaultTab } from "../background/mock/defaultTab";

let container: typeof import("../../src/background/di").container;
const tab = { ...defaultTab, id: 10, index: 2, windowId: 7, splitViewId: -1 };
const ctx = { sender: { tab, tabId: 10, frameId: 0 } };
const tabs = {
  get: vi.fn(),
  query: vi.fn(),
  duplicate: vi.fn(),
  remove: vi.fn(),
  create: vi.fn(),
  createSplit: vi.fn(),
  unsplit: vi.fn(),
  update: vi.fn(),
};
function operation(key: string) {
  const { type } = JSON.parse(defaultJSONSettings).keymaps[key];
  const op = container
    .get<OperatorRegistry>(OperatorRegistry)
    .getOperator(type);
  if (!op) throw new Error(`Missing operator for ${key}`);
  return op;
}
const run = (key: string) => operation(key).run(ctx, {});
beforeEach(async () => {
  vi.stubGlobal("chrome", {
    ...chrome,
    tabs,
    storage: {
      ...chrome.storage,
      onChanged: { addListener: vi.fn() },
      local: { get: vi.fn().mockResolvedValue({}), set: vi.fn() },
      sync: { get: vi.fn().mockResolvedValue({}) },
    },
  });
  ({ container } = await import("../../src/background/di"));
  tabs.get.mockResolvedValue(tab);
  tabs.duplicate.mockResolvedValue({ ...tab, id: 11 });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it.each([
  ["sJ", 3, [10, 11]],
  ["sK", 1, [11, 10]],
] as const)("pairs %s in tab order", async (key, index, ids) => {
  tabs.query.mockResolvedValue([{ ...tab, id: 11, index }]);
  await run(key);
  expect(tabs.query).toHaveBeenCalledWith({ windowId: 7, index });
  expect(tabs.createSplit).toHaveBeenCalledWith(ids);
});
it("does not wrap at the first tab", async () => {
  tabs.get.mockResolvedValue({ ...tab, index: 0 });
  await expect(run("sK")).rejects.toThrow("No adjacent");
  expect(tabs.createSplit).not.toHaveBeenCalled();
});
it.each([{ pinned: true }, { groupId: 42 }, { splitViewId: 0 }])(
  "rejects incompatible neighbors %o",
  async (props) => {
    tabs.query.mockResolvedValue([{ ...tab, id: 11, ...props }]);
    await expect(run("sJ")).rejects.toThrow();
    expect(tabs.createSplit).not.toHaveBeenCalled();
  },
);
it("focuses the peer even when the split ID is zero", async () => {
  tabs.get.mockResolvedValue({ ...tab, splitViewId: 0 });
  tabs.query.mockResolvedValue([
    { id: 10, splitViewId: 0 },
    { id: 12, splitViewId: 1 },
    { id: 11, splitViewId: 0 },
  ]);
  await run("ss");
  expect(tabs.update).toHaveBeenCalledWith(11, { active: true });
});
it("separates the pair without closing a tab", async () => {
  tabs.get.mockResolvedValue({ ...tab, splitViewId: 5 });
  await run("so");
  await container.get(CommandUseCase).exec(ctx, "unsplit");
  expect(tabs.unsplit).toHaveBeenCalledTimes(2);
  expect(tabs.unsplit).toHaveBeenCalledWith(5);
  expect(tabs.remove).not.toHaveBeenCalled();
});
it("accepts both command names with no arguments", async () => {
  for (const command of ["vs", "vsplit"])
    await container.get(CommandUseCase).exec(ctx, command);
  expect(tabs.duplicate).toHaveBeenCalledTimes(2);
  expect(tabs.createSplit).toHaveBeenCalledWith([10, 11]);
});
it("removes only the new duplicate if pairing fails", async () => {
  tabs.createSplit.mockRejectedValueOnce(new Error("failed"));
  await expect(run("sv")).rejects.toThrow("failed");
  expect(tabs.remove).toHaveBeenCalledWith(11);
});
it("does not create tabs when the API is missing", async () => {
  vi.stubGlobal("chrome", { tabs: { ...tabs, createSplit: undefined } });
  await expect(run("sv")).rejects.toThrow("unavailable");
  expect(tabs.duplicate).not.toHaveBeenCalled();
});
it("opens a hinted link alongside its source", async () => {
  const op = operation(";s");
  const action = container
    .get<HintActionFactory>(HintActionFactory)
    .createHintAction(op.name());
  const href = "https://example.org/";
  vi.spyOn(HintClientImpl.prototype, "getElement").mockResolvedValue({
    tagName: "a",
    href,
    attributes: {},
  });
  await action.activate(
    10,
    { frameId: 0, element: "42", tag: "a" },
    { background: false, newTab: false },
  );
  expect(tabs.create).toHaveBeenCalledWith({
    windowId: 7,
    index: 3,
    url: href,
    splitWithTabId: 10,
    active: true,
  });
});
it.each([
  ["vs https://example.org", "https://example.org/"],
  ["vsplit two words", "https://google.com/search?q=two%20words"],
])("opens %s in split view", async (text, url) => {
  await container.get(CommandUseCase).exec(ctx, text);
  expect(tabs.create).toHaveBeenCalledWith(
    expect.objectContaining({ url, splitWithTabId: 10 }),
  );
});
