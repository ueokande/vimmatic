import type { ReceiverWithContext } from "../../messaging";
import type { Schema } from "../../messaging/schema/background";
import type { RequestContext } from "./types";

export type BackgroundReceiver = ReceiverWithContext<Schema, RequestContext>;
export const BackgroundRoutes = Symbol("BackgroundRoutes");
export interface BackgroundRoutes {
  registerBackgroundRoutes(receiver: BackgroundReceiver): void;
}
