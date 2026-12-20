import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { ContentReceiver } from "../messaging/ContentRoutes";
import { ContentRoutes } from "../messaging/ContentRoutes";
import type { WindowReceiver, WindowRoutes } from "../messaging/WindowRoutes";
import { ConsoleFrameUseCase } from "../usecases/ConsoleFrameUseCase";

@provide(ContentRoutes)
export class ConsoleFrameController implements ContentRoutes, WindowRoutes {
  registerWindowRoutes(receiver: WindowReceiver) {
    receiver.route("console.unfocus").to(this.unfocus.bind(this));
    receiver.route("console.ready").to(this.ready.bind(this));
  }

  registerContentRoutes(receiver: ContentReceiver) {
    receiver.route("console.hide").to(this.unfocus.bind(this));
    receiver.route("console.resize").to(this.resize.bind(this));
  }

  constructor(
    @inject(ConsoleFrameUseCase)
    private readonly consoleFrameUseCase: ConsoleFrameUseCase,
  ) {}

  unfocus() {
    this.consoleFrameUseCase.unfocus();
  }

  ready() {
    this.consoleFrameUseCase.makeConsoleReady();
  }

  resize({ width, height }: { width: number; height: number }) {
    this.consoleFrameUseCase.resize(width, height);
  }
}
