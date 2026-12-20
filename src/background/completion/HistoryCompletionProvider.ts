import { provide } from "@inversifyjs/binding-decorators";
import type { CompletionItem } from "../../shared/completions";
import * as filters from "../command/filters";
import { CompletionProvider } from "./CompletionProvider";
import { COMPLETION_ITEM_LIMIT, getFaviconUrl } from "./utils";

@provide(CompletionProvider)
export class HistoryCompletionProvider implements CompletionProvider {
  readonly key = "h";
  readonly name = "History";

  async query(query: string): Promise<CompletionItem[]> {
    const items = await chrome.history.search({
      text: query,
      startTime: 0,
    });

    return [items]
      .map(filters.filterBlankTitle)
      .map(filters.filterHttp)
      .map(filters.filterByTailingSlash)
      .map((pages) => filters.filterByPathname(pages, COMPLETION_ITEM_LIMIT))
      .map((pages) => filters.filterByOrigin(pages, COMPLETION_ITEM_LIMIT))[0]
      .sort((x, y) => Number(y.visitCount) - Number(x.visitCount))
      .slice(0, COMPLETION_ITEM_LIMIT)
      .map((item) => ({
        primary: item.title,
        secondary: item.url,
        value: item.url!,
        icon: getFaviconUrl(item.url!),
      }));
  }
}
