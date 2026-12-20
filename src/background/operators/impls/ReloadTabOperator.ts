import { provide } from "@inversifyjs/binding-decorators";

import { z } from "zod";
import type { OperatorContext } from "../types";
import { Operator } from "../types";

@provide(Operator)
export class ReloadTabOperator implements Operator {
  readonly repeatable = true;

  name() {
    return "tabs.reload";
  }

  schema() {
    return z.object({
      cache: z.boolean().default(false),
    });
  }

  async run(
    _ctx: OperatorContext,
    { cache }: z.infer<ReturnType<ReloadTabOperator["schema"]>>,
  ): Promise<void> {
    await chrome.tabs.reload({ bypassCache: cache });
  }
}
