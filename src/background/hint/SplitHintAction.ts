import { inject, injectable } from "inversify";
import { HintClient } from "../clients/HintClient";
import { splitTab } from "../usecases/SplitView";
import type { HintAction, HintTarget } from "./types";

@injectable()
export class SplitHintAction implements HintAction {
  constructor(
    @inject(HintClient)
    private readonly hintClient: HintClient,
  ) {}

  description(): string {
    return "Open link in a split view";
  }

  lookupTargetSelector(): string {
    return ["a", "area"].join(",");
  }

  async activate(
    tabId: number,
    target: HintTarget,
    _opts: { newTab: boolean; background: boolean },
  ): Promise<void> {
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

    await splitTab(tabId, href);
  }
}
