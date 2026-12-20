import { provide } from "@inversifyjs/binding-decorators";
import type { PropertyType } from "./types";
import { Property } from "./types";

@provide(Property)
export class SmoothScrollProperty implements Property {
  name() {
    return "smoothscroll";
  }

  description() {
    return "smooth scroll";
  }

  type() {
    return "boolean" as const;
  }

  defaultValue() {
    return false;
  }

  validate(value: PropertyType) {
    if (typeof value !== "boolean") {
      throw new Error("not a boolean");
    }
  }
}
