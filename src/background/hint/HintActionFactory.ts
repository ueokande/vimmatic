import { provide } from "@inversifyjs/binding-decorators";
import { multiInject } from "inversify";
import { HintAction } from "./types";

export interface HintActionFactory {
  createHintAction(name: string): HintAction;
}

export const HintActionFactory = Symbol("HintActionFactory");

@provide(HintActionFactory)
export class HintActionFactoryImpl implements HintActionFactory {
  private readonly actions = new Map<string, HintAction>();
  constructor(@multiInject(HintAction) actions: HintAction[]) {
    for (const action of actions) {
      if (this.actions.has(action.name))
        throw new Error(`Duplicate hint action: ${action.name}`);
      this.actions.set(action.name, action);
    }
  }
  createHintAction(name: string): HintAction {
    const action = this.actions.get(name);
    if (!action) throw new Error(`Unknown hint action: ${name}`);
    return action;
  }
}
