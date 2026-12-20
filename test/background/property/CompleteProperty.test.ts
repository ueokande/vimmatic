import { describe, expect, test } from "vitest";
import { CompletionRegistry } from "../../../src/background/completion/CompletionRegistry";
import { CompleteProperty } from "../../../src/background/property/CompleteProperty";
import { completionRegistry } from "../mock/completionRegistry";

describe("CompleteProperty", () => {
  const prop = new CompleteProperty(completionRegistry());
  describe("validate", () => {
    const valids = ["s", "b", "h", "sbh", "sss"];
    test.each(valids)('it should not throw an error for "%s"', (value) => {
      expect(() => prop.validate(value)).not.toThrow();
    });

    const invalids = ["xyz", 10];
    test.each(invalids)('it should throw an error for "%s"', (value) => {
      expect(() => prop.validate(value)).toThrow();
    });
  });
});

test("validates completion keys against the installed providers", () => {
  const registry = new CompletionRegistry([
    { key: "x", name: "Example", query: async () => [] },
  ]);
  const prop = new CompleteProperty(registry);
  expect(() => prop.validate("xx")).not.toThrow();
  expect(() => prop.validate("s")).toThrow("invalid character: s");
});
