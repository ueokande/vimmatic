import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { AddonEnabledUseCase } from "../../usecases/AddonEnabledUseCase";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class DisableAddonOperator implements Operator {
  constructor(
    @inject(AddonEnabledUseCase)
    private readonly addonEnabledUseCase: AddonEnabledUseCase,
  ) {}

  name(): string {
    return "addon.disable";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    await this.addonEnabledUseCase.disable(sender.tabId);
  }
}
