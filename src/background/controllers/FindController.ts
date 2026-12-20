import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { Completions } from "../../shared/completions";
import type { BackgroundReceiver } from "../messaging/BackgroundRoutes";
import { BackgroundRoutes } from "../messaging/BackgroundRoutes";
import type { RequestContext } from "../messaging/types";
import { FindUseCase } from "../usecases/FindUseCase";

@provide(BackgroundRoutes)
export class FindController implements BackgroundRoutes {
  registerBackgroundRoutes(receiver: BackgroundReceiver) {
    receiver.route("console.find.enter").to(this.exec.bind(this));
    receiver
      .route("console.find.completions")
      .to(this.getCompletions.bind(this));
  }

  constructor(
    @inject(FindUseCase)
    private findUseCase: FindUseCase,
  ) {}

  exec(
    { sender }: RequestContext,
    { keyword }: { keyword?: string },
  ): Promise<void> {
    if (typeof sender.tab?.id === "undefined") {
      return Promise.resolve();
    }
    return this.findUseCase.startFind(sender.tab.id, keyword);
  }

  async getCompletions(
    _ctx: RequestContext,
    { query }: { query: string },
  ): Promise<Completions> {
    const histories = await this.findUseCase.getHistories(query);
    const items = histories.map((hist) => ({
      primary: hist,
      value: hist,
    }));
    return [
      {
        name: "Find History",
        items,
      },
    ];
  }
}
