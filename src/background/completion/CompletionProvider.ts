import type { CompletionItem } from "../../shared/completions";

export const CompletionProvider = Symbol("CompletionProvider");
export interface CompletionProvider {
  readonly key: string;
  readonly name: string;
  query(text: string): Promise<CompletionItem[]>;
}
