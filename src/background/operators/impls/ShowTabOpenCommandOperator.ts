import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { z } from "zod";
import { ConsoleClient } from "../../clients/ConsoleClient";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class ShowTabOpenCommandOperator implements Operator {
  constructor(
    @inject(ConsoleClient)
    private readonly consoleClient: ConsoleClient,
  ) {}

  name() {
    return "command.show.tabopen";
  }

  schema() {
    return z.object({
      alter: z.boolean().default(false),
    });
  }

  async run(
    { sender }: OperatorContext,
    { alter }: z.infer<ReturnType<ShowTabOpenCommandOperator["schema"]>>,
  ): Promise<void> {
    let command = "tabopen ";
    if (alter) {
      command += sender.tab?.url || "";
    }
    return this.consoleClient.showCommand(sender.tabId, command);
  }
}
