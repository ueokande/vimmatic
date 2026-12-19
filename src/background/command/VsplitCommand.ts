import * as urls from "../../shared/urls";
import type { PropertySettings } from "../settings/PropertySettings";
import type { SearchEngineSettings } from "../settings/SearchEngineSettings";
import { splitTab } from "../usecases/SplitView";
import { OpenCommandHelper } from "./OpenCommandHelper";
import type { Command, CommandContext, Completions } from "./types";

export class VsplitCommand implements Command {
  constructor(
    private readonly searchEngineSettings: SearchEngineSettings,
    propertySettings: PropertySettings,
    private readonly openCommandHelper: OpenCommandHelper = new OpenCommandHelper(
      searchEngineSettings,
      propertySettings,
    ),
  ) {}

  names(): string[] {
    return ["vs", "vsplit"];
  }

  fullname(): string {
    return "vsplit";
  }

  description(): string {
    return "Duplicate this tab or open a URL or search in a split view";
  }

  getCompletions(_force: boolean, query: string): Promise<Completions> {
    return this.openCommandHelper.getCompletions(query);
  }

  async exec(
    { sender }: CommandContext,
    _force: boolean,
    args: string,
  ): Promise<void> {
    const url = args.trim()
      ? urls.searchUrl(args, await this.searchEngineSettings.get())
      : undefined;
    await splitTab(sender.tabId, url);
  }
}
