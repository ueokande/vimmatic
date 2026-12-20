import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { LastSelectedTabRepository } from "../../repositories/LastSelectedTabRepository";
import { Operator } from "../types";

@provide(Operator)
export class SelectPreviousSelectedTabOperator implements Operator {
  constructor(
    @inject(LastSelectedTabRepository)
    private readonly lastSelectedTabRepository: LastSelectedTabRepository,
  ) {}

  name() {
    return "tabs.prevsel";
  }

  schema() {}

  async run(): Promise<void> {
    const lastTabId =
      await this.lastSelectedTabRepository.getLastSelectedTabId();
    if (!lastTabId) {
      return;
    }
    await chrome.tabs.update(lastTabId, { active: true });
  }
}
