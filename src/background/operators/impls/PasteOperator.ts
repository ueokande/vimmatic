import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { z } from "zod";
import * as urls from "../../../shared/urls";
import { ClipboardRepository } from "../../repositories/ClipboardRepository";
import { SearchEngineSettings } from "../../settings/SearchEngineSettings";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class PasteOperator implements Operator {
  constructor(
    @inject(ClipboardRepository)
    private readonly clipboard: ClipboardRepository,
    @inject(SearchEngineSettings)
    private readonly searchEngineSettings: SearchEngineSettings,
  ) {}

  name() {
    return "urls.paste";
  }

  schema() {
    return z.object({
      newTab: z.boolean().default(false),
    });
  }

  async run(
    _ctx: OperatorContext,
    { newTab }: z.infer<ReturnType<PasteOperator["schema"]>>,
  ): Promise<void> {
    const text = await this.clipboard.read();
    const search = await this.searchEngineSettings.get();
    const url = urls.searchUrl(text, search);

    if (newTab) {
      await chrome.tabs.create({ url });
    } else {
      await chrome.tabs.update({ url });
    }
  }
}
