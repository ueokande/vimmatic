import {
  focusSplit,
  splitAdjacent,
  splitTab,
  unsplit,
} from "../../usecases/SplitView";
import type { Operator, OperatorContext } from "../types";

const actions = {
  "tabs.split": splitTab,
  "tabs.split.next": (id: number) => splitAdjacent(id, 1),
  "tabs.split.prev": (id: number) => splitAdjacent(id, -1),
  "tabs.split.focus": focusSplit,
  "tabs.unsplit": unsplit,
};

export class SplitTabOperator implements Operator {
  constructor(private readonly action: keyof typeof actions) {}
  name() {
    return this.action;
  }
  schema() {}
  run({ sender }: OperatorContext) {
    return actions[this.action](sender.tabId);
  }
  static all() {
    return (Object.keys(actions) as (keyof typeof actions)[]).map(
      (name) => new SplitTabOperator(name),
    );
  }
}
