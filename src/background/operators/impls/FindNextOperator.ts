import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { FindUseCase } from "../../usecases/FindUseCase";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class FindNextOperator implements Operator {
  constructor(
    @inject(FindUseCase)
    private readonly findUseCase: FindUseCase,
  ) {}

  name(): string {
    return "find.next";
  }

  schema() {}

  async run(ctx: OperatorContext): Promise<void> {
    this.findUseCase.findNext(ctx.sender.tabId);
  }
}
