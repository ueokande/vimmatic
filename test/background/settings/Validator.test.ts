import { describe, expect, test } from "vitest";
import { CompletionRegistry } from "../../../src/background/completion/CompletionRegistry";
import { CloseTabOperator } from "../../../src/background/operators/impls/CloseTabOperator";
import { DuplicateTabOperator } from "../../../src/background/operators/impls/DuplicateTabOperator";
import { OperatorRegistryImpl } from "../../../src/background/operators/OperatorRegistry";
import { completionRegistry } from "../mock/completionRegistry";
import "../../../src/background/property";
import { buildProviderModule } from "@inversifyjs/binding-decorators";
import { Container } from "inversify";
import { PropertyRegistryImpl } from "../../../src/background/property/PropertyRegistry";
import { Validator } from "../../../src/background/settings/Validator";
import { Keymaps } from "../../../src/shared/keymaps";
import { Search } from "../../../src/shared/search";

describe("Validator", () => {
  const operatorRegistry = new OperatorRegistryImpl();
  operatorRegistry.register(new CloseTabOperator());
  operatorRegistry.register(new DuplicateTabOperator());

  const container = new Container({ autobind: true });
  container.load(buildProviderModule());
  container.bind(CompletionRegistry).toConstantValue(completionRegistry());
  const sut = new Validator(
    container.get(PropertyRegistryImpl),
    operatorRegistry,
  );

  test("it do nothing on valid settings", () => {
    sut.validate({});
    sut.validate({
      keymaps: new Keymaps({
        d: { type: "tabs.close", props: {} },
        D: { type: "tabs.close", props: { select: "left" } },
        zd: { type: "tabs.duplicate", props: {} },
      }),
      search: new Search("google", {
        google: "https://google.com/search?q={}",
        yahoo: "https://search.yahoo.com/search?p={}",
      }),
      properties: {
        smoothscroll: true,
        hintchars: "abc",
      },
    });
  });

  test("it throws an error on invalid property", () => {
    expect(() => {
      sut.validate({
        properties: {
          smoothscroll: "true",
        },
      });
    }).toThrow("Invalid smoothscroll property: not a boolean");

    expect(() => {
      sut.validate({
        properties: {
          hintchars: 123,
        },
      });
    }).toThrow("Invalid hintchars property: not a string");

    expect(() => {
      sut.validate({
        properties: {
          filetype: "typescript",
        },
      });
    }).toThrow("Unknown property: filetype");
  });

  test("it throws an error on invalid keymaps", () => {
    expect(() => {
      sut.validate({
        keymaps: new Keymaps({
          d: { type: "harakiri", props: {} },
        }),
      });
    }).toThrow("Unknown keymap: harakiri");

    expect(() => {
      sut.validate({
        keymaps: new Keymaps({
          D: { type: "tabs.close", props: { force: "1" } },
        }),
      });
    }).toThrow(
      "Invalid property 'force' on keymap 'D': Invalid input: expected boolean, received string",
    );
  });
});
