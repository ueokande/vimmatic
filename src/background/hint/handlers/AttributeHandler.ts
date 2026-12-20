import { injectable } from "inversify";
import type { HintContext } from "./HintTargetHandler";

@injectable()
export class AttributeHandler {
  readonly selectors = [
    "[contenteditable=true]",
    '[contenteditable=""]',
    '[tabindex]:not([tabindex="-1"])',
    '[role="button"]',
    "[onclick]",
  ];

  async activate({ element, focus, click }: HintContext): Promise<void> {
    const { contenteditable, tabindex, onclick } = element.attributes;
    if (contenteditable) return focus();
    if (tabindex || onclick) return click();
  }
}
