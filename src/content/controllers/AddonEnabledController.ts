import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { ContentReceiver } from "../messaging/ContentRoutes";
import { ContentRoutes } from "../messaging/ContentRoutes";
import { AddonEnabledUseCase } from "../usecases/AddonEnabledUseCase";

@provide(ContentRoutes)
export class AddonEnabledController implements ContentRoutes {
  registerContentRoutes(receiver: ContentReceiver) {
    receiver.route("addon.enable").to(this.enable.bind(this));
    receiver.route("addon.disable").to(this.disable.bind(this));
  }

  constructor(
    @inject(AddonEnabledUseCase)
    private readonly addonEnabledUseCase: AddonEnabledUseCase,
  ) {}

  async enable(): Promise<void> {
    this.addonEnabledUseCase.applyTabEnabled(true);
  }

  async disable(): Promise<void> {
    this.addonEnabledUseCase.applyTabEnabled(false);
  }
}
