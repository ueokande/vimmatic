import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { ContentMessageClient } from "../../clients/ContentMessageClient";
import { PropertySettings } from "../../settings/PropertySettings";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class ScrollToBottomOperator implements Operator {
  constructor(
    @inject(ContentMessageClient)
    private readonly contentMessageClient: ContentMessageClient,
    @inject(PropertySettings)
    private readonly propertySettings: PropertySettings,
  ) {}

  name() {
    return "scroll.bottom";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    const smooth = await this.propertySettings.getProperty("smoothscroll");
    await this.contentMessageClient.scrollToBottom(
      sender.tabId,
      sender.frameId,
      smooth as boolean,
    );
  }
}
