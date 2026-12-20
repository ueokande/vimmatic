import { provide } from "@inversifyjs/binding-decorators";

import { Operator } from "../types";

@provide(Operator)
export class PinTabOperator implements Operator {
  name(): string {
    return "tabs.pin";
  }

  schema() {}

  async run(): Promise<void> {
    await chrome.tabs.update({ pinned: true });
  }
}
