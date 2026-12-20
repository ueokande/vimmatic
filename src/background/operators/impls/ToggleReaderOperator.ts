import { provide } from "@inversifyjs/binding-decorators";

import { Operator } from "../types";

@provide(Operator)
export class ToggleReaderOperator implements Operator {
  name() {
    return "tabs.reader.toggle";
  }

  schema() {}

  async run(): Promise<void> {
    await chrome.tabs.toggleReaderMode();
  }
}
