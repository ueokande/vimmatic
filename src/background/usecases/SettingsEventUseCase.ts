import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { ContentMessageClient } from "../clients/ContentMessageClient";
import type { SettingsRepository } from "../settings/SettingsRepository";
import { PermanentSettingsRepository } from "../settings/SettingsRepository";
import { EventUseCase } from "./EventUseCase";
import { EventUseCaseHelper } from "./EventUseCaseHelper";

@provide(EventUseCase)
export class SettingsEventUseCase implements EventUseCase {
  constructor(
    @inject(PermanentSettingsRepository)
    private readonly settingsRepository: SettingsRepository,
    @inject(ContentMessageClient)
    private readonly contentMessageClient: ContentMessageClient,
    @inject(EventUseCaseHelper)
    private readonly eventUseCaseHelper: EventUseCaseHelper,
  ) {}

  registerEvents() {
    this.settingsRepository.onChanged(async () => {
      const [tab] = await chrome.tabs.query({
        currentWindow: true,
        active: true,
      });
      this.contentMessageClient.settingsChanged(tab.id!);
    });
    chrome.tabs.onActivated.addListener(async ({ tabId }) => {
      if (await this.eventUseCaseHelper.isSystemTab(tabId)) {
        return;
      }
      this.contentMessageClient.settingsChanged(tabId);
    });
  }
}
