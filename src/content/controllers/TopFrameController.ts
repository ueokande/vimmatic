import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { ContentReceiver } from "../messaging/ContentRoutes";
import { ContentRoutes } from "../messaging/ContentRoutes";
import type { WindowReceiver, WindowRoutes } from "../messaging/WindowRoutes";
import { TopFrameUseCase } from "../usecases/TopFrameUseCase";
import type { WindowRequestContext } from "./types";

@provide(ContentRoutes)
export class TopFrameController implements ContentRoutes, WindowRoutes {
  registerWindowRoutes(receiver: WindowReceiver) {
    receiver.route("notify.frame.id").to(this.saveChildFrame.bind(this));
  }

  registerContentRoutes(receiver: ContentReceiver) {
    receiver.route("get.window.viewport").to(this.getWindowViewport.bind(this));
    receiver.route("get.frame.position").to(this.getFramePosition.bind(this));
  }

  constructor(
    @inject(TopFrameUseCase)
    private readonly topFrameUseCase: TopFrameUseCase,
  ) {}

  saveChildFrame(
    ctx: WindowRequestContext,
    { frameId }: { frameId: number },
  ): Promise<void> {
    return this.topFrameUseCase.saveChildFrame(frameId, ctx.sender);
  }

  async getWindowViewport(): Promise<{
    width: number;
    height: number;
  }> {
    return this.topFrameUseCase.getWindowViewsize();
  }

  async getFramePosition({
    frameId,
  }: {
    frameId: number;
  }): Promise<{ x: number; y: number } | undefined> {
    return this.topFrameUseCase.getFramePosition(frameId);
  }
}
