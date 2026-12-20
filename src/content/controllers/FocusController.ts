import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { ContentReceiver } from "../messaging/ContentRoutes";
import { ContentRoutes } from "../messaging/ContentRoutes";
import { FocusPresenter } from "../presenters/FocusPresenter";

@provide(ContentRoutes)
export class FocusController implements ContentRoutes {
  registerContentRoutes(receiver: ContentReceiver) {
    receiver.route("focus.input").to(this.focusFirstElement.bind(this));
  }

  constructor(
    @inject(FocusPresenter)
    private readonly focusPresenter: FocusPresenter,
  ) {}

  async focusFirstElement() {
    this.focusPresenter.focusFirstElement();
  }
}
