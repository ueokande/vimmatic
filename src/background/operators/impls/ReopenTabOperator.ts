import { provide } from "@inversifyjs/binding-decorators";

import { Operator } from "../types";

@provide(Operator)
export class ReopenTabOperator implements Operator {
  readonly repeatable = true;

  name() {
    return "tabs.reopen";
  }

  schema() {}

  async run(): Promise<void> {
    const window = await chrome.windows.getCurrent();
    const sessions = await chrome.sessions.getRecentlyClosed();
    const session = sessions.find((s) => {
      return s.tab && s.tab.windowId === window.id;
    });
    if (!session) {
      return;
    }
    if (session.tab?.sessionId) {
      await chrome.sessions.restore(session.tab.sessionId);
    } else if (session.window?.sessionId) {
      await chrome.sessions.restore(session.window.sessionId);
    }
  }
}
