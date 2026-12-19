import { unsplit } from "../usecases/SplitView";
import type { Command, CommandContext, Completions } from "./types";

export class UnsplitCommand implements Command {
  names(): string[] {
    return ["unsplit"];
  }

  fullname(): string {
    return "unsplit";
  }

  description(): string {
    return "Separate both tabs in the current split view";
  }

  getCompletions(_force: boolean, _query: string): Promise<Completions> {
    return Promise.resolve([]);
  }

  async exec(
    { sender }: CommandContext,
    _force: boolean,
    _args: string,
  ): Promise<void> {
    await unsplit(sender.tabId);
  }
}
