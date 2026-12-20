import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { Completions } from "../../shared/completions";
import type { BackgroundReceiver } from "../messaging/BackgroundRoutes";
import { BackgroundRoutes } from "../messaging/BackgroundRoutes";
import type { RequestContext } from "../messaging/types";
import { CommandUseCase } from "../usecases/CommandUseCase";

@provide(BackgroundRoutes)
export class CommandController implements BackgroundRoutes {
  registerBackgroundRoutes(receiver: BackgroundReceiver) {
    receiver.route("console.command.enter").to(this.exec.bind(this));
    receiver
      .route("console.command.completions")
      .to(this.getCompletions.bind(this));
  }

  constructor(
    @inject(CommandUseCase)
    private readonly commandUseCase: CommandUseCase,
  ) {}

  async exec(ctx: RequestContext, { text }: { text: string }): Promise<void> {
    return this.commandUseCase.exec(ctx, text);
  }

  async getCompletions(
    _ctx: RequestContext,
    { query }: { query: string },
  ): Promise<Completions> {
    return this.commandUseCase.getCompletions(query);
  }
}
