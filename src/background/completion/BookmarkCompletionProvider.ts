import { provide } from "@inversifyjs/binding-decorators";
import type { CompletionItem } from "../../shared/completions";
import { CompletionProvider } from "./CompletionProvider";
import { COMPLETION_ITEM_LIMIT, getFaviconUrl } from "./utils";

@provide(CompletionProvider)
export class BookmarkCompletionProvider implements CompletionProvider {
  readonly key = "b";
  readonly name = "Bookmarks";

  async query(query: string): Promise<CompletionItem[]> {
    const items = await chrome.bookmarks.search({ query });
    return items
      .filter((item) => item.title.length > 0)
      .filter((item) => typeof item.url !== "undefined")
      .filter((item) => {
        let url: URL;
        try {
          url = new URL(item.url!);
        } catch {
          return false;
        }
        return url.protocol !== "place:";
      })
      .slice(0, COMPLETION_ITEM_LIMIT)
      .map((item) => ({
        primary: item.title,
        secondary: item.url,
        value: item.url!,
        icon: getFaviconUrl(item.url!),
      }));
  }
}
