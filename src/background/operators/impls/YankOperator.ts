import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { ConsoleClient } from "../../clients/ConsoleClient";
import { ClipboardRepository } from "../../repositories/ClipboardRepository";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class YankOperator implements Operator {
  constructor(
    @inject(ClipboardRepository)
    private readonly clipboard: ClipboardRepository,
    @inject(ConsoleClient)
    private readonly consoleClient: ConsoleClient,
  ) {}

  name() {
    return "urls.yank";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    if (typeof sender.tab.url === "undefined") {
      return;
    }
    await this.clipboard.write(sender.tab.url);
    await this.consoleClient.showInfo(sender.tabId, `Yanked ${sender.tab.url}`);
  }
}
