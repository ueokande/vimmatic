import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { Operation } from "../../shared/operation";
import type { BackgroundReceiver } from "../messaging/BackgroundRoutes";
import { BackgroundRoutes } from "../messaging/BackgroundRoutes";
import type { RequestContext } from "../messaging/types";
import { OperationUseCase } from "../usecases/OperationUseCase";

@provide(BackgroundRoutes)
export class OperationController implements BackgroundRoutes {
  registerBackgroundRoutes(receiver: BackgroundReceiver) {
    receiver.route("background.operation").to(this.exec.bind(this));
  }

  constructor(
    @inject(OperationUseCase)
    private readonly operationUseCase: OperationUseCase,
  ) {}

  async exec(
    ctx: RequestContext,
    {
      repeat,
      op,
    }: {
      repeat: number;
      op: Operation;
    },
  ): Promise<void> {
    await this.operationUseCase.run(ctx, op, repeat);
  }
}
