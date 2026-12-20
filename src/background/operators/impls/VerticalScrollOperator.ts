import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { z } from "zod";
import { ContentMessageClient } from "../../clients/ContentMessageClient";
import { PropertySettings } from "../../settings/PropertySettings";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class VerticalScrollOperator implements Operator {
  constructor(
    @inject(ContentMessageClient)
    private readonly contentMessageClient: ContentMessageClient,
    @inject(PropertySettings)
    private readonly propertySettings: PropertySettings,
  ) {}

  name() {
    return "scroll.vertically";
  }

  schema() {
    return z.object({
      count: z.number().default(1),
    });
  }

  async run(
    { sender }: OperatorContext,
    { count }: z.infer<ReturnType<VerticalScrollOperator["schema"]>>,
  ): Promise<void> {
    const smooth = await this.propertySettings.getProperty("smoothscroll");
    await this.contentMessageClient.scrollVertically(
      sender.tabId,
      sender.frameId,
      count,
      smooth as boolean,
    );
  }
}
