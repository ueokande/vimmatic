import { expect, it, vi } from "vitest";
import { OperatorRegistryImpl } from "../../../src/background/operators/OperatorRegistry";
import { OperationUseCase } from "../../../src/background/usecases/OperationUseCase";
import { defaultTab } from "../mock/defaultTab";

const ctx = { sender: { tab: { ...defaultTab, id: 1 }, frameId: 0 } };

it("records an opted-in operation once even with a count and preserves it across other operations", async () => {
  const registry = new OperatorRegistryImpl();
  const repository = { getLastOperation: vi.fn(), setLastOperation: vi.fn() };
  const useCase = new OperationUseCase(registry, repository);
  const run = vi.fn();
  registry.register({
    name: () => "example",
    repeatable: true,
    schema() {},
    run,
  });
  const other = vi.fn();
  registry.register({ name: () => "other", schema() {}, run: other });
  const op = { type: "example", props: { force: true } };
  await useCase.run(ctx, op, 3);
  await useCase.run(ctx, { type: "other", props: {} }, 2);
  expect(run).toHaveBeenCalledTimes(3);
  expect(other).toHaveBeenCalledTimes(2);
  expect(repository.setLastOperation).toHaveBeenCalledExactlyOnceWith(op);
});
