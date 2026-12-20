import { provide } from "@inversifyjs/binding-decorators";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class TogglePinnedTabOperator implements Operator {
  name(): string {
    return "tabs.pin.toggle";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    await chrome.tabs.update({ pinned: !sender.tab.pinned });
  }
}
