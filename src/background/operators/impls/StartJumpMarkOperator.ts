import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { Mode } from "../../../shared/mode";
import { ModeUseCase } from "../../usecases/ModeUseCase";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class StartJumpMarkOperator implements Operator {
  constructor(
    @inject(ModeUseCase)
    private readonly modeUseCase: ModeUseCase,
  ) {}

  name() {
    return "mark.jump.prefix";
  }

  schema() {}

  run({ sender }: OperatorContext): Promise<void> {
    return this.modeUseCase.setMode(sender.tabId, Mode.MarkJump);
  }
}
