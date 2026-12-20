import { inject, injectable } from "inversify";
import { CompletionRegistry } from "../completion/CompletionRegistry";
import { PropertySettings } from "../settings/PropertySettings";
import type { Completions } from "./types";

@injectable()
export class OpenCommandHelper {
  constructor(
    @inject(CompletionRegistry) private readonly registry: CompletionRegistry,
    @inject(PropertySettings)
    private readonly propertySettings: PropertySettings,
  ) {}
  async getCompletions(query: string): Promise<Completions> {
    const complete = await this.propertySettings.getProperty("complete");
    const completions: Completions = [];
    for (const key of String(complete)) {
      const provider = this.registry.get(key);
      if (provider)
        completions.push({
          name: provider.name,
          items: await provider.query(query),
        });
    }
    return completions;
  }
}
