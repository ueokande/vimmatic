import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { ContentReceiver } from "../messaging/ContentRoutes";
import { ContentRoutes } from "../messaging/ContentRoutes";
import { FrameUseCase } from "../usecases/FrameUseCase";

@provide(ContentRoutes)
export class FrameController implements ContentRoutes {
  registerContentRoutes(receiver: ContentReceiver) {
    receiver.route("notify.frame.id").to(this.notifyToParent.bind(this));
  }

  constructor(
    @inject(FrameUseCase)
    private readonly frameUseCase: FrameUseCase,
  ) {}

  notifyToParent({ frameId }: { frameId: number }): Promise<void> {
    return this.frameUseCase.notifyFrameIdToTop(frameId);
  }
}
