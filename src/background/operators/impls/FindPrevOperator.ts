import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { FindUseCase } from "../../usecases/FindUseCase";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class FindPrevOperator implements Operator {
  constructor(
    @inject(FindUseCase)
    private readonly findUseCase: FindUseCase,
  ) {}

  name(): string {
    return "find.prev";
  }

  schema() {}

  async run(ctx: OperatorContext): Promise<void> {
    this.findUseCase.findPrev(ctx.sender.tabId);
  }
}
