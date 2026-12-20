import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { z } from "zod";
import { BrowserSettingRepository } from "../../repositories/BrowserSettingRepository";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class OpenHomeOperator implements Operator {
  constructor(
    @inject(BrowserSettingRepository)
    private readonly browserSettingRepository: BrowserSettingRepository,
  ) {}

  name() {
    return "navigate.home";
  }

  schema() {
    return z.object({
      newTab: z.boolean().default(false),
    });
  }

  async run(
    _ctx: OperatorContext,
    { newTab }: z.infer<ReturnType<OpenHomeOperator["schema"]>>,
  ): Promise<void> {
    const urls = await this.browserSettingRepository.getHomepageUrls();
    if (urls.length === 1 && !newTab) {
      await chrome.tabs.update({ url: urls[0] });
      return;
    }
    for (const url of urls) {
      await chrome.tabs.create({ url });
    }
  }
}
