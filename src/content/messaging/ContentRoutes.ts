import type { Receiver } from "../../messaging";
import type { Schema } from "../../messaging/schema/content";

export type ContentReceiver = Receiver<Schema>;
export const ContentRoutes = Symbol("ContentRoutes");
export interface ContentRoutes {
  registerContentRoutes(receiver: ContentReceiver): void;
}
