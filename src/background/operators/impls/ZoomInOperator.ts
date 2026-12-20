import { provide } from "@inversifyjs/binding-decorators";
import type { OperatorContext } from "../types";
import { Operator } from "../types";
import { ZoomHelper } from "./ZoomHelper";

@provide(Operator)
export class ZoomInOperator implements Operator {
  readonly repeatable = true;

  private readonly zoomHelper = new ZoomHelper();

  name() {
    return "zoom.in";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    await this.zoomHelper.zoomIn(sender.tabId);
  }
}
