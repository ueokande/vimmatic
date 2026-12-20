import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { BackgroundReceiver } from "../messaging/BackgroundRoutes";
import { BackgroundRoutes } from "../messaging/BackgroundRoutes";
import type { RequestContext } from "../messaging/types";
import { ConsoleUseCase } from "../usecases/ConsoleUseCase";

@provide(BackgroundRoutes)
export class ConsoleController implements BackgroundRoutes {
  registerBackgroundRoutes(receiver: BackgroundReceiver) {
    receiver.route("console.resize").to(this.resize.bind(this));
  }

  constructor(
    @inject(ConsoleUseCase)
    private readonly consoleUseCase: ConsoleUseCase,
  ) {}

  resize(
    { sender }: RequestContext,
    { width, height }: { width: number; height: number },
  ) {
    if (typeof sender.tab?.id === "undefined") {
      return;
    }
    return this.consoleUseCase.resize(sender.tab.id, width, height);
  }
}
