import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { TabPresenter } from "../../presenters/TabPresenter";
import type { HintContext } from "./HintTargetHandler";
import { HintTargetHandler } from "./HintTargetHandler";

@provide(HintTargetHandler)
export class LinkHandler implements HintTargetHandler {
  readonly tags = ["a", "area"];
  constructor(
    @inject(TabPresenter) private readonly tabPresenter: TabPresenter,
  ) {}
  async activate({ tabId, element, opts, click }: HintContext): Promise<void> {
    const { href } = element;
    if (!href || href === "#" || href.startsWith("javascript:")) return click();
    if (opts.newTab || element.attributes.target === "_blank") {
      await this.tabPresenter.openNewTab(href, tabId, opts.background);
    } else {
      await this.tabPresenter.openToTab(href, tabId);
    }
  }
}
