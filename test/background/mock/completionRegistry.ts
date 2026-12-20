import { BookmarkCompletionProvider } from "../../../src/background/completion/BookmarkCompletionProvider";
import { CompletionRegistry } from "../../../src/background/completion/CompletionRegistry";
import { HistoryCompletionProvider } from "../../../src/background/completion/HistoryCompletionProvider";
import { SearchEngineCompletionProvider } from "../../../src/background/completion/SearchEngineCompletionProvider";
import type { SearchEngineSettings } from "../../../src/background/settings/SearchEngineSettings";

export function completionRegistry(
  search: SearchEngineSettings = {
    get: async () => ({ defaultEngine: "", engines: {} }),
  },
) {
  return new CompletionRegistry([
    new BookmarkCompletionProvider(),
    new HistoryCompletionProvider(),
    new SearchEngineCompletionProvider(search),
  ]);
}
