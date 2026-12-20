import { provide } from "@inversifyjs/binding-decorators";
import { multiInject } from "inversify";
import { SimplexReceiverWithContext } from "../../messaging";
import type { Schema as WindowMessageSchema } from "../../messaging/schema/window";
import type { WindowRequestContext } from "../controllers/types";
import { MessageListener } from "./MessageListener";
import { WindowRoutes } from "./WindowRoutes";

@provide(MessageListener)
export class WindowMessageListener {
  private readonly receiver: SimplexReceiverWithContext<
    WindowMessageSchema,
    WindowRequestContext
  > = new SimplexReceiverWithContext();

  constructor(@multiInject(WindowRoutes) controllers: WindowRoutes[]) {
    for (const controller of controllers)
      controller.registerWindowRoutes(this.receiver);
  }
  listen() {
    if (window !== window.top) return;
    window.addEventListener("message", (event: MessageEvent) => {
      const sender = event.source;
      if (
        sender === null ||
        sender instanceof MessagePort ||
        // ServiceWorker is not defined on about:blank
        (typeof ServiceWorker !== "undefined" &&
          sender instanceof ServiceWorker)
      ) {
        return;
      }
      let message: unknown;
      try {
        message = JSON.parse(event.data);
      } catch {
        // ignore unexpected message
        return;
      }

      if (typeof message !== "object" && message !== null) {
        return;
      }

      const { type, args } = message as { type: unknown; args: unknown };
      if (
        typeof type !== "string" ||
        (typeof args !== "undefined" && typeof args !== "object")
      ) {
        // ignore unexpected message
        return;
      }

      const ctx = { sender: sender as Window };
      try {
        this.receiver.receive(ctx, type, args);
      } catch (e) {
        // biome-ignore lint/suspicious/noConsole: intentional debug logging
        console.error(e);
      }
    });
  }
}
