import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { Mode } from "../../shared/mode";
import type { ContentReceiver } from "../messaging/ContentRoutes";
import { ContentRoutes } from "../messaging/ContentRoutes";
import { ModeRepository } from "../repositories/ModeRepository";

@provide(ContentRoutes)
export class ModeController implements ContentRoutes {
  registerContentRoutes(receiver: ContentReceiver) {
    receiver.route("set.mode").to(this.setMode.bind(this));
  }

  constructor(
    @inject(ModeRepository)
    private readonly modeRepository: ModeRepository,
  ) {}

  setMode({ mode }: { mode: Mode }): void {
    this.modeRepository.setMode(mode);
  }
}
