import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { BackgroundReceiver } from "../messaging/BackgroundRoutes";
import { BackgroundRoutes } from "../messaging/BackgroundRoutes";
import type { RequestContext } from "../messaging/types";
import { HintKeyUseCase } from "../usecases/HintKeyUseCase";
import { HintModeUseCase } from "../usecases/HintModeUseCase";
import { MarkJumpUseCase } from "../usecases/MarkJumpUseCase";
import { MarkSetUseCase } from "../usecases/MarkSetUseCase";
import { ModeUseCase } from "../usecases/ModeUseCase";

@provide(BackgroundRoutes)
export class KeyController implements BackgroundRoutes {
  registerBackgroundRoutes(receiver: BackgroundReceiver) {
    receiver.route("press.key").to(this.pressKey.bind(this));
  }

  constructor(
    @inject(MarkSetUseCase)
    private readonly markSetUseCase: MarkSetUseCase,
    @inject(MarkJumpUseCase)
    private readonly markJumpUseCase: MarkJumpUseCase,
    @inject(HintModeUseCase)
    private readonly hintModeUseCase: HintModeUseCase,
    @inject(HintKeyUseCase)
    private readonly hintKeyUseCase: HintKeyUseCase,
    @inject(ModeUseCase)
    private readonly modeUseCase: ModeUseCase,
  ) {}

  async pressKey({ sender }: RequestContext, { key }: { key: string }) {
    if (typeof sender.tab?.id === "undefined") {
      return;
    }

    const mode = await this.modeUseCase.getMode();
    if (mode === "follow") {
      const result = await this.hintKeyUseCase.pressKey(sender.tab.id, key);
      if (result === "cancel") {
        await this.hintModeUseCase.cancel(sender.tab.id);
        await this.modeUseCase.resetMode(sender.tab.id);
      } else if (result === "activate") {
        await this.hintModeUseCase.stop(sender.tab.id);
        await this.modeUseCase.resetMode(sender.tab.id);
      }
    } else if (mode === "mark-set") {
      await this.markSetUseCase.setMark(sender.tab, key);
      await this.modeUseCase.resetMode(sender.tab.id);
    } else if (mode === "mark-jump") {
      await this.markJumpUseCase.jumpToMark(key);
      await this.modeUseCase.resetMode(sender.tab.id);
    }
  }
}
