import { provide } from "@inversifyjs/binding-decorators";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class DuplicateTabOperator implements Operator {
  readonly repeatable = true;

  name(): string {
    return "tabs.duplicate";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    await chrome.tabs.duplicate(sender.tabId);
  }
}
