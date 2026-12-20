import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { ConsoleClient } from "../clients/ConsoleClient";
import { TabQueryHelper } from "./TabQueryHelper";
import type { CommandContext, Completions } from "./types";
import { Command } from "./types";

@provide(Command)
export class UnpinCommand implements Command {
  constructor(
    @inject(TabQueryHelper) private readonly tabQueryHelper: TabQueryHelper,
    @inject(ConsoleClient) private readonly consoleClient: ConsoleClient,
  ) {}

  names(): string[] {
    return ["unpin"];
  }

  fullname(): string {
    return "unpin";
  }

  description(): string {
    return "Make a tab unpinned";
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
    let targetTabId: number | undefined;
    const keywords = args.trim();
    if (keywords.length === 0) {
      targetTabId = sender.tabId;
    } else {
      const tabs = await this.tabQueryHelper.queryTabs(keywords, {
        includePinned: true,
      });
      if (tabs.length === 0) {
        throw new Error(`No matching buffer for ${keywords}`);
      }

      targetTabId = tabs[0].id!;
    }

    await chrome.tabs.update(targetTabId, { pinned: false });
    await this.consoleClient.showInfo(sender.tabId, "Unpinned tab");
  }
}
