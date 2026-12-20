import { provide } from "@inversifyjs/binding-decorators";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class NavigateParentOperator implements Operator {
  readonly repeatable = true;

  name() {
    return "navigate.parent";
  }

  schema() {}

  async run({ sender }: OperatorContext): Promise<void> {
    if (typeof sender.tab.url === "undefined") {
      return;
    }
    const url = new URL(sender.tab.url);
    if (url.hash.length > 0) {
      url.hash = "";
    } else if (url.search.length > 0) {
      url.search = "";
    } else {
      const basenamePattern = /\/[^/]+$/;
      const lastDirPattern = /\/[^/]+\/$/;
      if (basenamePattern.test(url.pathname)) {
        url.pathname = url.pathname.replace(basenamePattern, "/");
      } else if (lastDirPattern.test(url.pathname)) {
        url.pathname = url.pathname.replace(lastDirPattern, "/");
      }
    }
    await chrome.tabs.update({ url: url.href });
  }
}
