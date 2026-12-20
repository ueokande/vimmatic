import { provide } from "@inversifyjs/binding-decorators";
import type { OperatorContext } from "../types";
import { Operator } from "../types";
import { ZoomHelper } from "./ZoomHelper";

@provide(Operator)
export class ZoomOutOperator implements Operator {
  readonly repeatable = true;

  private readonly zoomHelper = new ZoomHelper();

  name() {
    return "zoom.out";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    await this.zoomHelper.zoomOut(sender.tabId);
  }
}
