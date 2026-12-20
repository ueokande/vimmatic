import { provide } from "@inversifyjs/binding-decorators";
import type { PropertyType } from "./types";
import { Property } from "./types";

@provide(Property)
export class IgnoreCaseProperty implements Property {
  name() {
    return "ignorecase";
  }

  description() {
    return "Ignore case in the find mode";
  }

  type() {
    return "boolean" as const;
  }

  defaultValue() {
    // prefer the browser setting instead of vim's default
    return true;
  }

  validate(value: PropertyType) {
    if (typeof value !== "boolean") {
      throw new Error("not a boolean");
    }
  }
}
