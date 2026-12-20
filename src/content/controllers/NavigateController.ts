import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { ContentReceiver } from "../messaging/ContentRoutes";
import { ContentRoutes } from "../messaging/ContentRoutes";
import { NavigateUseCase } from "../usecases/NavigateUseCase";

@provide(ContentRoutes)
export class NavigateController implements ContentRoutes {
  registerContentRoutes(receiver: ContentReceiver) {
    receiver.route("navigate.link.next").to(this.openLinkNext.bind(this));
    receiver.route("navigate.link.prev").to(this.openLinkPrev.bind(this));
    receiver.route("navigate.history.next").to(this.openHistoryNext.bind(this));
    receiver.route("navigate.history.prev").to(this.openHistoryPrev.bind(this));
  }

  constructor(
    @inject(NavigateUseCase)
    private readonly navigateUseCase: NavigateUseCase,
  ) {}

  openHistoryNext(): Promise<void> {
    this.navigateUseCase.openHistoryNext();
    return Promise.resolve();
  }

  openHistoryPrev(): Promise<void> {
    this.navigateUseCase.openHistoryPrev();
    return Promise.resolve();
  }

  openLinkNext(): Promise<void> {
    this.navigateUseCase.openLinkNext();
    return Promise.resolve();
  }

  openLinkPrev(): Promise<void> {
    this.navigateUseCase.openLinkPrev();
    return Promise.resolve();
  }
}
