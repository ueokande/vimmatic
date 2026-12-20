import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { NavigateClient } from "../../clients/NavigateClient";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class NavigateHistoryPrevOperator implements Operator {
  readonly repeatable = true;

  constructor(
    @inject(NavigateClient)
    private readonly navigateClient: NavigateClient,
  ) {}

  name() {
    return "navigate.history.prev";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    await this.navigateClient.historyPrev(sender.tabId);
  }
}
