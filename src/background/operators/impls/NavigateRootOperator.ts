import { provide } from "@inversifyjs/binding-decorators";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class NavigateRootOperator implements Operator {
  readonly repeatable = true;

  name() {
    return "navigate.root";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    if (typeof sender.tab.url === "undefined") {
      return;
    }
    const url = new URL(sender.tab.url);
    await chrome.tabs.update({ url: url.origin });
  }
}
