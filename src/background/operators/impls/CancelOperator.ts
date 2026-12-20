import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { ConsoleClient } from "../../clients/ConsoleClient";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class CancelOperator implements Operator {
  constructor(
    @inject(ConsoleClient)
    private readonly consoleClient: ConsoleClient,
  ) {}

  name(): string {
    return "cancel";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    return this.consoleClient.hide(sender.tabId);
  }
}
