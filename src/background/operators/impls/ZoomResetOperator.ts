import { provide } from "@inversifyjs/binding-decorators";

import { Operator } from "../types";

@provide(Operator)
export class ZoomResetOperator implements Operator {
  name() {
    return "zoom.neutral";
  }

  schema() {}

  async run(): Promise<void> {
    return chrome.tabs.setZoom(0);
  }
}
