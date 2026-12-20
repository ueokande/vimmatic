import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { ContentMessageClient } from "../../clients/ContentMessageClient";
import { PropertySettings } from "../../settings/PropertySettings";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class ScrollToHomeOperator implements Operator {
  constructor(
    @inject(ContentMessageClient)
    private readonly contentMessageClient: ContentMessageClient,
    @inject(PropertySettings)
    private readonly propertySettings: PropertySettings,
  ) {}

  name() {
    return "scroll.home";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    const smooth = await this.propertySettings.getProperty("smoothscroll");
    await this.contentMessageClient.scrollToHome(
      sender.tabId,
      sender.frameId,
      smooth as boolean,
    );
  }
}
