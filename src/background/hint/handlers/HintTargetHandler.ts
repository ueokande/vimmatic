import type { HTMLElementType } from "../../../shared/HTMLElementType";

export interface HintContext {
  tabId: number;
  element: HTMLElementType;
  opts: { newTab: boolean; background: boolean };
  click(): Promise<void>;
  focus(): Promise<void>;
}

export const HintTargetHandler = Symbol("HintTargetHandler");
export interface HintTargetHandler {
  readonly tags: readonly string[];
  activate(context: HintContext): Promise<void>;
}
