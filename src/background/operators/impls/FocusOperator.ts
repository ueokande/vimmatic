import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { ContentMessageClient } from "../../clients/ContentMessageClient";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class FocusOperator implements Operator {
  constructor(
    @inject(ContentMessageClient)
    private readonly contentMessageClient: ContentMessageClient,
  ) {}

  name(): string {
    return "focus.input";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    return this.contentMessageClient.focusFirstInput(sender.tabId);
  }
}
