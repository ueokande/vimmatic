import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { Mode } from "../../../shared/mode";
import { ModeUseCase } from "../../usecases/ModeUseCase";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class StartSetMarkOperator implements Operator {
  constructor(
    @inject(ModeUseCase)
    private readonly modeUseCase: ModeUseCase,
  ) {}

  name() {
    return "mark.set.prefix";
  }

  schema() {}

  run(ctx: OperatorContext): Promise<void> {
    return this.modeUseCase.setMode(ctx.sender.tabId, Mode.MarkSet);
  }
}
