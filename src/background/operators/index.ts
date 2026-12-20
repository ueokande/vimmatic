import type { Container } from "inversify";
import { commandOperators } from "./groups/commands";
import { hintOperators } from "./groups/hints";
import { miscOperators } from "./groups/misc";
import { navigationOperators } from "./groups/navigation";
import { scrollOperators } from "./groups/scroll";
import { tabOperators } from "./groups/tabs";
import { SplitTabOperator } from "./impls/SplitTabOperator";
import type { OperatorRegistry } from "./OperatorRegistry";
import type { Operator } from "./types";

const operatorClasses = [
  ...tabOperators,
  ...hintOperators,
  ...commandOperators,
  ...navigationOperators,
  ...scrollOperators,
  ...miscOperators,
];

export function registerOperators(
  container: Container,
  registry: OperatorRegistry,
): void {
  for (const OperatorClass of operatorClasses) {
    registry.register(container.get<Operator>(OperatorClass));
  }
  for (const operator of SplitTabOperator.all()) {
    registry.register(operator);
  }
}
