import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { ConsoleClient } from "../clients/ConsoleClient";
import { HintClient } from "../clients/HintClient";
import type { ActionResult, HintTarget } from "./types";
import { HintAction } from "./types";

@provide(HintAction)
export class WinopenCommandHintAction implements HintAction {
  readonly name = "hint.command.winopen";
  constructor(
    @inject(HintClient)
    private readonly hintClient: HintClient,
    @inject(ConsoleClient)
    private readonly consoleClient: ConsoleClient,
  ) {}

  description(): string {
    return "Show winopen command";
  }

  lookupTargetSelector(): string {
    return ["a", "area"].join(",");
  }

  async activate(
    tabId: number,
    target: HintTarget,
    _opts: {
      newTab: boolean;
      background: boolean;
    },
  ): Promise<ActionResult | void> {
    const element = await this.hintClient.getElement(
      tabId,
      target.frameId,
      target.element,
    );
    if (!element) {
      return;
    }

    const href = element.href;
    if (!href) {
      return;
    }

    await this.consoleClient.showCommand(tabId, `winopen ${href}`);
    return { keepConsole: true };
  }
}
