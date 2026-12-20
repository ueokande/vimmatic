import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { ConsoleClient } from "../clients/ConsoleClient";
import { TabQueryHelper } from "./TabQueryHelper";
import type { CommandContext, Completions } from "./types";
import { Command } from "./types";

@provide(Command)
export class TogglePinCommand implements Command {
  constructor(
    @inject(TabQueryHelper) private readonly tabQueryHelper: TabQueryHelper,
    @inject(ConsoleClient) private readonly consoleClient: ConsoleClient,
  ) {}

  names(): string[] {
    return ["togglepin"];
  }

  fullname(): string {
    return "togglepin";
  }

  description(): string {
    return "Toggle a tab's pinning";
  }

  getCompletions(_force: boolean, query: string): Promise<Completions> {
    return this.tabQueryHelper.getCompletions(query, {
      includePinned: true,
    });
  }

  async exec(
    { sender }: CommandContext,
    _force: boolean,
    args: string,
  ): Promise<void> {
    let targetTab: chrome.tabs.Tab | undefined;
    const keywords = args.trim();
    if (keywords.length === 0) {
      targetTab = sender.tab;
    } else {
      const tabs = await this.tabQueryHelper.queryTabs(keywords, {
        includePinned: true,
      });
      if (tabs.length === 0) {
        throw new Error(`No matching buffer for ${keywords}`);
      }
      targetTab = tabs[0];
    }
    if (typeof targetTab.id !== "number") {
      return;
    }

    await chrome.tabs.update(targetTab.id, { pinned: !targetTab.pinned });
    await this.consoleClient.showInfo(sender.tabId, "Toggled tab pinning");
  }
}
