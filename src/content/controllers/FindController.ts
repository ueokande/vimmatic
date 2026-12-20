import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { FindQuery } from "../../shared/findQuery";
import type { ContentReceiver } from "../messaging/ContentRoutes";
import { ContentRoutes } from "../messaging/ContentRoutes";
import { FindUseCase } from "../usecases/FindUseCase";

@provide(ContentRoutes)
export class FindController implements ContentRoutes {
  registerContentRoutes(receiver: ContentReceiver) {
    receiver.route("find.next").to(this.findNext.bind(this));
    receiver.route("find.prev").to(this.findPrev.bind(this));
    receiver.route("find.clear.selection").to(this.clearSelection.bind(this));
  }

  constructor(
    @inject(FindUseCase)
    private readonly findUseCase: FindUseCase,
  ) {}

  findNext(query: FindQuery): Promise<boolean> {
    const found = this.findUseCase.findNext(query);
    return Promise.resolve(found);
  }

  findPrev(query: FindQuery): Promise<boolean> {
    const found = this.findUseCase.findPrev(query);
    return Promise.resolve(found);
  }

  clearSelection(): Promise<void> {
    this.findUseCase.clearSelection();
    return Promise.resolve();
  }
}
