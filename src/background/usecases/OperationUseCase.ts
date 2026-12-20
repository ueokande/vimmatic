import { inject, injectable } from "inversify";
import type { Operation } from "../../shared/operation";
import type { RequestContext } from "../messaging/types";
import { OperatorRegistry } from "../operators/OperatorRegistry";
import type { OperatorContext } from "../operators/types";
import { RepeatRepository } from "../repositories/RepeatRepository";

@injectable()
export class OperationUseCase {
  constructor(
    @inject(OperatorRegistry)
    private readonly operatorRegistry: OperatorRegistry,
    @inject(RepeatRepository)
    private readonly repeatRepository: RepeatRepository,
  ) {}

  async run(ctx: RequestContext, op: Operation, repeat: number): Promise<void> {
    if (
      typeof ctx.sender.tab?.id === "undefined" ||
      typeof ctx.sender.frameId === "undefined"
    ) {
      return;
    }
    const opCtx: OperatorContext = {
      sender: {
        tabId: ctx.sender.tab.id,
        frameId: ctx.sender.frameId,
        tab: ctx.sender.tab,
      },
    };

    const operator = this.operatorRegistry.getOperator(op.type);
    if (!operator) {
      throw new Error(`unknown operation: ${op.type}`);
    }
    if (operator.repeatable) {
      await this.repeatRepository.setLastOperation(op);
    }

    for (let i = 0; i < repeat; ++i) {
      await operator.run(opCtx, op.props);
    }
  }
}
