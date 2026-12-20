import { afterEach, expect, it, vi } from "vitest";
import { CommandRegistry } from "../../src/background/command/CommandRegistry";
import { HintActionFactory } from "../../src/background/hint/HintActionFactory";
import { OperatorRegistry } from "../../src/background/operators/OperatorRegistry";
import { PropertyRegistry } from "../../src/background/property/PropertyRegistry";
import { RepeatRepositoryImpl } from "../../src/background/repositories/RepeatRepository";
import {
  Receiver,
  ReceiverWithContext,
  SimplexReceiverWithContext,
} from "../../src/messaging";
import { defaultSettings } from "../../src/settings";
import { defaultTab } from "../background/mock/defaultTab";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function backgroundContainer() {
  vi.stubGlobal("chrome", {
    ...chrome,
    storage: { ...chrome.storage, onChanged: { addListener: vi.fn() } },
  });
  const { container } = await import("../../src/background/di");
  return container;
}

it("resolves repeat against the populated operator registry", async () => {
  const container = await backgroundContainer();
  const registry = container.get<OperatorRegistry>(OperatorRegistry);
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

it("loads default operations, hint actions and ordered completions in the background", async () => {
  const container = await backgroundContainer();
  const { Application } = await import("../../src/background/Application");
  const routes = vi.spyOn(ReceiverWithContext.prototype, "route");
  container.get(Application);
  expect(routes).toHaveBeenCalledTimes(12);
  const registry = container.get<OperatorRegistry>(OperatorRegistry);
  const hints = container.get<HintActionFactory>(HintActionFactory);
  for (const [key, { type }] of defaultSettings.keymaps!.entries()) {
    expect(registry.getOperator(type)?.name(), key).toBe(type);
    if (type.startsWith("hint."))
      expect(hints.createHintAction(type).name).toBe(type);
  }
  expect(registry.getOperator("follow.start")?.name()).toBe("follow.start");
  expect(
    container
      .get<CommandRegistry>(CommandRegistry)
      .getCommands()
      .map((c) => c.fullname()),
  ).toEqual([
    "addbookmark",
    "buffer",
    "bdelete",
    "bdeletes",
    "help",
    "open",
    "tabopen",
    "winopen",
    "quitall",
    "quit",
    "set",
    "pin",
    "unpin",
    "togglepin",
  ]);
  expect(
    container
      .get<PropertyRegistry>(PropertyRegistry)
      .getProperties()
      .map((p) => p.name()),
  ).toEqual([
    "hintchars",
    "smoothscroll",
    "complete",
    "colorscheme",
    "ignorecase",
    "findmode",
  ]);
});

it("resolves content and window routes in the content application", async () => {
  vi.stubGlobal("window", { top: {} });
  const { container } = await import("../../src/content/di");
  const { Application } = await import("../../src/content/Application");
  const content = vi.spyOn(Receiver.prototype, "route");
  const frame = vi.spyOn(SimplexReceiverWithContext.prototype, "route");
  container.get(Application);
  expect(content).toHaveBeenCalledTimes(33);
  expect(frame).toHaveBeenCalledTimes(3);
});

it("keeps dot repeat separate from tab selection and repeat itself", async () => {
  const container = await backgroundContainer();
  const registry = container.get<OperatorRegistry>(OperatorRegistry);
  for (const name of [
    "tabs.close",
    "tabs.duplicate",
    "navigate.history.next",
    "zoom.in",
  ]) {
    expect(registry.getOperator(name)?.repeatable, name).toBe(true);
  }
  for (const name of [
    "tabs.next",
    "tabs.pin.toggle",
    "zoom.neutral",
    "repeat",
  ]) {
    expect(registry.getOperator(name)!.repeatable, name).toBeFalsy();
  }
});
