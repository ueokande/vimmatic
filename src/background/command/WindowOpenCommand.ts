import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import * as urls from "../../shared/urls";

import { SearchEngineSettings } from "../settings/SearchEngineSettings";
import { OpenCommandHelper } from "./OpenCommandHelper";
import type { CommandContext, Completions } from "./types";
import { Command } from "./types";

@provide(Command)
export class WindowOpenCommand implements Command {
  constructor(
    @inject(SearchEngineSettings)
    private readonly searchEngineSettings: SearchEngineSettings,
    @inject(OpenCommandHelper)
    private readonly openCommandHelper: OpenCommandHelper,
  ) {}

  names(): string[] {
    return ["w", "winopen"];
  }

  fullname(): string {
    return "winopen";
  }

  description(): string {
    return "Open a URL or search by keywords in new window";
  }

  getCompletions(_force: boolean, query: string): Promise<Completions> {
    return this.openCommandHelper.getCompletions(query);
  }

  async exec(
    _ctx: CommandContext,
    _force: boolean,
    args: string,
  ): Promise<void> {
    const search = await this.searchEngineSettings.get();
    const url = urls.searchUrl(args, search);
    await chrome.windows.create({ url });
  }
}
