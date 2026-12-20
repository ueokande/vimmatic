import { provide } from "@inversifyjs/binding-decorators";
import { multiInject } from "inversify";
import { Receiver } from "../../messaging";
import type { Schema } from "../../messaging/schema/content";
import { ContentRoutes } from "./ContentRoutes";
import { MessageListener } from "./MessageListener";
import "../controllers/AddonEnabledController";
import "../controllers/ConsoleFrameController";
import "../controllers/FindController";
import "../controllers/FocusController";
import "../controllers/FrameController";
import "../controllers/HintController";
import "../controllers/ModeController";
import "../controllers/NavigateController";
import "../controllers/ScrollController";
import "../controllers/SettingsController";
import "../controllers/TopFrameController";

@provide(MessageListener)
export class ContentMessageListener {
  private readonly receiver: Receiver<Schema> = new Receiver();

  constructor(@multiInject(ContentRoutes) controllers: ContentRoutes[]) {
    for (const controller of controllers)
      controller.registerContentRoutes(this.receiver);
  }
  listen() {
    chrome.runtime.onMessage.addListener(
      (message: unknown, _sender, sendResponse) => {
        if (typeof message !== "object" && message !== null) {
          // biome-ignore lint/suspicious/noConsole: intentional debug logging
          console.warn("unexpected message format:", message);
          return;
        }
        const { type, args } = message as { type: unknown; args: unknown };
        if (
          typeof type !== "string" ||
          (typeof args !== "undefined" && typeof args !== "object")
        ) {
          // biome-ignore lint/suspicious/noConsole: intentional debug logging
          console.warn("unexpected message format:", message);
          return;
        }

        if (process.env.NODE_ENV === "development") {
          const style = "background-color: purple; color: white; padding: 4px;";
          // biome-ignore lint/suspicious/noConsole: intentional debug logging
          console.debug("%cRECEIVE%c %s %o", style, "", type, args);
        }

        const ret = this.receiver.receive(type, args);
        Promise.resolve(ret)
          .then(sendResponse)
          .catch((err) => {
            // biome-ignore lint/suspicious/noConsole: intentional debug logging
            console.error(err);
          });
        return true;
      },
    );
  }
}
