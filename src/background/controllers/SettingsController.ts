import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { BackgroundReceiver } from "../messaging/BackgroundRoutes";
import { BackgroundRoutes } from "../messaging/BackgroundRoutes";
import type { RequestContext } from "../messaging/types";
import { SettingsUseCase } from "../usecases/SettingsUseCase";

@provide(BackgroundRoutes)
export class SettingsController implements BackgroundRoutes {
  registerBackgroundRoutes(receiver: BackgroundReceiver) {
    receiver.route("settings.get.property").to(this.getProperty.bind(this));
    receiver.route("settings.get.style").to(this.getStyle.bind(this));
    receiver.route("settings.query").to(this.getSettings.bind(this));
    receiver.route("settings.validate").to(this.validate.bind(this));
  }

  constructor(
    @inject(SettingsUseCase)
    private readonly settingsUseCase: SettingsUseCase,
  ) {}

  async getSettings(_ctx: RequestContext): Promise<unknown> {
    return this.settingsUseCase.getSettings();
  }

  async getProperty(
    _ctx: RequestContext,
    {
      name,
    }: {
      name: string;
    },
  ): Promise<string | number | boolean> {
    return this.settingsUseCase.getProperty(name);
  }

  async getStyle(
    _ctx: RequestContext,
    {
      name,
    }: {
      name: string;
    },
  ): Promise<Record<string, string>> {
    return this.settingsUseCase.getStyle(name);
  }

  async validate(
    _ctx: RequestContext,
    { settings }: { settings: unknown },
  ): Promise<{ error?: string }> {
    const error = await this.settingsUseCase.validate(settings);
    return { error };
  }
}
