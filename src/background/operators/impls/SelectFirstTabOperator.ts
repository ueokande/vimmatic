import { provide } from "@inversifyjs/binding-decorators";

import { Operator } from "../types";

@provide(Operator)
export class SelectFirstTabOperator implements Operator {
  name() {
    return "tabs.first";
  }

  schema() {}

  async run(): Promise<void> {
    const tabs = await chrome.tabs.query({ currentWindow: true });
    const tab = tabs[0];
    if (typeof tab.id === "undefined") {
      throw new Error(`tab ${tab.index} has not id`);
    }
    await chrome.tabs.update(tab.id, { active: true });
  }
}
