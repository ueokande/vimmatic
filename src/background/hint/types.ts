export type HintTarget = {
  frameId: number;
  element: string;
  tag: string;
};

export type ActionResult = {
  keepConsole: boolean;
};

export const HintAction = Symbol("HintAction");

export interface HintAction {
  readonly name: string;
  description(): string;

  lookupTargetSelector(): string;

  activate(
    tabId: number,
    target: HintTarget,
    opts: { newTab: boolean; background: boolean },
  ): Promise<ActionResult | void>;
}
