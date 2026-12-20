import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { z } from "zod";
import { ConsoleClient } from "../../clients/ConsoleClient";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class ShowWinOpenCommandOperator implements Operator {
  constructor(
    @inject(ConsoleClient)
    private readonly consoleClient: ConsoleClient,
  ) {}

  name() {
    return "command.show.winopen";
  }

  schema() {
    return z.object({
      alter: z.boolean().default(false),
    });
  }

  async run(
    { sender }: OperatorContext,
    { alter }: z.infer<ReturnType<ShowWinOpenCommandOperator["schema"]>>,
  ): Promise<void> {
    let command = "winopen ";
    if (alter) {
      command += sender.tab?.url || "";
    }
    return this.consoleClient.showCommand(sender.tabId, command);
  }
}
