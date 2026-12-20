import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { HintClient } from "../clients/HintClient";
import { TabPresenter } from "../presenters/TabPresenter";
import type { HintTarget } from "./types";
import { HintAction } from "./types";

@provide(HintAction)
export class TabopenHintAction implements HintAction {
  readonly name = "hint.tabopen";
  constructor(
    @inject(HintClient)
    private readonly hintClient: HintClient,
    @inject(TabPresenter)
    private readonly tabPresenter: TabPresenter,
  ) {}

  description(): string {
    return "Open link";
  }

  lookupTargetSelector(): string {
    return ["a", "area"].join(",");
  }

  async activate(
    tabId: number,
    target: HintTarget,
    opts: {
      newTab: boolean;
      background: boolean;
    },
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

    await this.tabPresenter.openNewTab(href, tabId, opts.background);
  }
}
