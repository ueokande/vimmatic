import type { z } from "zod";

export type Props = Record<string, string | number | boolean>;
export type PropsSchema = ReturnType<typeof z.object>;
export type OperatorContext = {
  sender: {
    tabId: number;
    frameId: number;
    tab: chrome.tabs.Tab;
  };
};

export const Operator = Symbol("Operator");

export interface Operator {
  /** Opt in to dot repeat, independent of the numeric count prefix. */
  readonly repeatable?: boolean;

  name(): string;

  schema(): PropsSchema | void;

  run(ctx: OperatorContext, props: Props): Promise<void>;
}
