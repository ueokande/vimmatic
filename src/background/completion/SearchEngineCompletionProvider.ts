import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { CompletionItem } from "../../shared/completions";
import { SearchEngineSettings } from "../settings/SearchEngineSettings";
import { CompletionProvider } from "./CompletionProvider";
import { getFaviconUrl } from "./utils";

@provide(CompletionProvider)
export class SearchEngineCompletionProvider implements CompletionProvider {
  readonly key = "s";
  readonly name = "Search Engines";
  constructor(
    @inject(SearchEngineSettings)
    private readonly searchEngineSettings: SearchEngineSettings,
  ) {}
  async query(query: string): Promise<CompletionItem[]> {
    const { engines } = await this.searchEngineSettings.get();
    return Object.keys(engines)
      .filter((engine) => engine.startsWith(query))
      .map((engine) => ({
        primary: engine,
        value: engine,
        icon: getFaviconUrl(engines[engine]),
      }));
  }
}
