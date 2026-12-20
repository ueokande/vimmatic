import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { AddonEnabledUseCase } from "../../usecases/AddonEnabledUseCase";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class ToggleAddonOperator implements Operator {
  constructor(
    @inject(AddonEnabledUseCase)
    private readonly addonEnabledUseCase: AddonEnabledUseCase,
  ) {}

  name(): string {
    return "addon.toggle.enabled";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    await this.addonEnabledUseCase.toggle(sender.tabId);
  }
}
