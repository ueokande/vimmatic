import { provide } from "@inversifyjs/binding-decorators";
import { inject, multiInject } from "inversify";
import { HintClient } from "../clients/HintClient";
import { AttributeHandler } from "./handlers/AttributeHandler";
import type { HintContext } from "./handlers/HintTargetHandler";
import { HintTargetHandler } from "./handlers/HintTargetHandler";
import type { HintTarget } from "./types";
import { HintAction } from "./types";

@provide(HintAction)
export class QuickHintAction implements HintAction {
  readonly name = "hint.quick";
  private readonly handlers = new Map<string, HintTargetHandler>();
  constructor(
    @inject(HintClient)
    private readonly hintClient: HintClient,
    @inject(AttributeHandler) private readonly fallback: AttributeHandler,
    @multiInject(HintTargetHandler) handlers: HintTargetHandler[],
  ) {
    for (const handler of handlers) {
      for (const tag of handler.tags) {
        if (this.handlers.has(tag))
          throw new Error(`Duplicate quick hint handler: ${tag}`);
        this.handlers.set(tag, handler);
      }
    }
  }

  description(): string {
    return "Quick hint";
  }

  lookupTargetSelector(): string {
    return [...this.handlers.keys(), ...this.fallback.selectors].join(",");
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

    const context: HintContext = {
      tabId,
      element,
      opts,
      click: () =>
        this.hintClient.clickElement(tabId, target.frameId, target.element),
      focus: () =>
        this.hintClient.focusElement(tabId, target.frameId, target.element),
    };
    // A native control may also match an attribute selector.
    const handler =
      this.handlers.get(element.tagName.toLowerCase()) ?? this.fallback;
    return handler.activate(context);
  }
}
