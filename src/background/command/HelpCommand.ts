import { provide } from "@inversifyjs/binding-decorators";
import type { CommandContext, Completions } from "./types";
import { Command } from "./types";

const url = "https://ueokande.github.io/vimmatic/";

@provide(Command)
export class HelpCommand implements Command {
  names(): string[] {
    return ["h", "help"];
  }

  fullname(): string {
    return "help";
  }

  description(): string {
    return "Open Vimmatic help in new tab";
  }

  getCompletions(_force: boolean, _query: string): Promise<Completions> {
    return Promise.resolve([]);
  }

  async exec(
    _ctx: CommandContext,
    _force: boolean,
    _args: string,
  ): Promise<void> {
    await chrome.tabs.create({ url, active: true });
  }
}
