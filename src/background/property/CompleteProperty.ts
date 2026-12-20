import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import { CompletionRegistry } from "../completion/CompletionRegistry";
import type { PropertyType } from "./types";
import { Property } from "./types";

@provide(Property)
export class CompleteProperty implements Property {
  constructor(
    @inject(CompletionRegistry) private readonly registry: CompletionRegistry,
  ) {}
  name() {
    return "complete";
  }

  description() {
    return "which are completed at the open page";
  }

  type() {
    return "string" as const;
  }

  defaultValue() {
    return "sbh";
  }

  validate(value: PropertyType) {
    if (typeof value !== "string") {
      throw new Error("not a string");
    }
    for (const ch of value) {
      if (!this.registry.get(ch)) throw new Error(`invalid character: ${ch}`);
    }
  }
}
