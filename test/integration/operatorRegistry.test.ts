import { afterEach, expect, it, vi } from "vitest";
import {
  OperatorRegistry,
  OperatorRegistryImpl,
} from "../../src/background/operators/OperatorRegistry";
import { RepeatRepositoryImpl } from "../../src/background/repositories/RepeatRepository";
import { defaultSettings } from "../../src/settings";
import { defaultTab } from "../background/mock/defaultTab";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function backgroundRegistry() {
  vi.stubGlobal("chrome", {
    ...chrome,
    storage: { ...chrome.storage, onChanged: { addListener: vi.fn() } },
  });
  const { container } = await import("../../src/background/di");
  return container.get<OperatorRegistry>(OperatorRegistry);
}

it("repeats an operation from the same registry", async () => {
  const registry = await backgroundRegistry();
  const ctx = { sender: { tab: defaultTab, tabId: 1, frameId: 0 } };
  const last = { type: "tabs.duplicate", props: {} };
  vi.spyOn(
    RepeatRepositoryImpl.prototype,
    "getLastOperation",
  ).mockResolvedValue(last);
  const run = vi
    .spyOn(registry.getOperator(last.type)!, "run")
    .mockResolvedValue();
  await registry.getOperator("repeat")!.run(ctx, {});
  expect(run).toHaveBeenCalledWith(ctx, last.props);
});

it("resolves every default keymap through the background registry", async () => {
  const registry = await backgroundRegistry();
  for (const [key, { type }] of defaultSettings.keymaps!.entries()) {
    expect(registry.getOperator(type)?.name(), key).toBe(type);
  }
});

it("rejects duplicate names without replacing the original operator", () => {
  const registry = new OperatorRegistryImpl();
  const first = { name: () => "cancel", schema() {}, run: vi.fn() };
  registry.register(first);
  expect(() => registry.register({ ...first })).toThrow(
    "Operator already registered: cancel",
  );
  expect(registry.getOperator("cancel")).toBe(first);
});
