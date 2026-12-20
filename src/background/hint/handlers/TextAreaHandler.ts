import { provide } from "@inversifyjs/binding-decorators";
import type { HintContext } from "./HintTargetHandler";
import { HintTargetHandler } from "./HintTargetHandler";

@provide(HintTargetHandler)
export class TextAreaHandler implements HintTargetHandler {
  readonly tags = ["textarea"];

  activate({ focus }: HintContext): Promise<void> {
    return focus();
  }
}
