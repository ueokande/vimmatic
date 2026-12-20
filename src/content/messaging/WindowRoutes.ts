import type { SimplexReceiverWithContext } from "../../messaging";
import type { Schema } from "../../messaging/schema/window";
import type { WindowRequestContext } from "../controllers/types";

export type WindowReceiver = SimplexReceiverWithContext<
  Schema,
  WindowRequestContext
>;
export const WindowRoutes = Symbol("WindowRoutes");
export interface WindowRoutes {
  registerWindowRoutes(receiver: WindowReceiver): void;
}
