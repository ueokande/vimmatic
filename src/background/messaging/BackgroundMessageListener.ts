import { inject, injectable, multiInject } from "inversify";
import { ReceiverWithContext } from "../../messaging";
import type { Schema } from "../../messaging/schema/background";
import { ConsoleClient } from "../clients/ConsoleClient";
import { BackgroundRoutes } from "./BackgroundRoutes";
import "../controllers/AddonEnabledController";
import "../controllers/CommandController";
import "../controllers/ConsoleController";
import "../controllers/FindController";
import "../controllers/KeyController";
import "../controllers/OperationController";
import "../controllers/SettingsController";
import type { RequestContext } from "./types";

@injectable()
export class BackgroundMessageListener {
  private readonly receiver: ReceiverWithContext<Schema, RequestContext> =
    new ReceiverWithContext();

  constructor(
    @multiInject(BackgroundRoutes) controllers: BackgroundRoutes[],
    @inject(ConsoleClient) private readonly consoleClient: ConsoleClient,
  ) {
    for (const controller of controllers)
      controller.registerBackgroundRoutes(this.receiver);
  }
  listen() {
    chrome.runtime.onMessage.addListener(
      (
        message: unknown,
        sender: chrome.runtime.MessageSender,
        sendResponse,
      ) => {
        const ctx: RequestContext = { sender };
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

        Promise.resolve()
          .then(() => this.receiver.receive(ctx, type, args))
          .then(sendResponse)
          .catch((err) => {
            // biome-ignore lint/suspicious/noConsole: intentional debug logging
            console.error(err);
            if (!sender.tab?.id) {
              return;
            }
            if (typeof err.message !== "string") {
              return;
            }
            this.consoleClient.showError(sender.tab.id, err.message);
          });
        return true;
      },
    );
  }
}
