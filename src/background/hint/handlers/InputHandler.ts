import { provide } from "@inversifyjs/binding-decorators";
import type { HintContext } from "./HintTargetHandler";
import { HintTargetHandler } from "./HintTargetHandler";

const clickableTypes = new Set([
  "file",
  "checkbox",
  "radio",
  "submit",
  "reset",
  "button",
  "image",
  "color",
]);

@provide(HintTargetHandler)
export class InputHandler implements HintTargetHandler {
  readonly tags = ["input", "textarea"];
  activate({ element, click, focus }: HintContext): Promise<void> {
    const type = element.attributes.type?.toLowerCase();
    if (
      element.tagName.toLowerCase() === "input" &&
      type &&
      clickableTypes.has(type)
    )
      return click();
    return focus();
  }
}
