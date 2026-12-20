import { provide } from "@inversifyjs/binding-decorators";

import { Operator } from "../types";

@provide(Operator)
export class UnpinTabOperator implements Operator {
  readonly repeatable = true;

  name(): string {
    return "tabs.unpin";
  }

  schema() {}

  async run(): Promise<void> {
    await chrome.tabs.update({ pinned: false });
  }
}
