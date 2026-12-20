import { injectable, multiInject } from "inversify";
import { CompletionProvider } from "./CompletionProvider";

@injectable()
export class CompletionRegistry {
  private readonly providers = new Map<string, CompletionProvider>();
  constructor(
    @multiInject(CompletionProvider) providers: CompletionProvider[],
  ) {
    for (const provider of providers) {
      if (this.providers.has(provider.key))
        throw new Error(`Duplicate completion key: ${provider.key}`);
      this.providers.set(provider.key, provider);
    }
  }
  get(key: string) {
    return this.providers.get(key);
  }
}
