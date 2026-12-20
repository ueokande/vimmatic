import { provide } from "@inversifyjs/binding-decorators";
import type { HintContext } from "./HintTargetHandler";
import { HintTargetHandler } from "./HintTargetHandler";

@provide(HintTargetHandler)
export class ButtonHandler implements HintTargetHandler {
  readonly tags = ["button", "summary"];
  activate({ click }: HintContext): Promise<void> {
    return click();
  }
}
