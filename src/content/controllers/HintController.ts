import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { HTMLElementType } from "../../shared/HTMLElementType";
import type { ContentReceiver } from "../messaging/ContentRoutes";
import { ContentRoutes } from "../messaging/ContentRoutes";
import { HintUseCase } from "../usecases/HintUseCase";

@provide(ContentRoutes)
export class HintController implements ContentRoutes {
  registerContentRoutes(receiver: ContentReceiver) {
    receiver.route("hint.lookup").to(this.lookupTargets.bind(this));
    receiver.route("hint.assign").to(this.assignTags.bind(this));
    receiver.route("hint.show").to(this.showHints.bind(this));
    receiver.route("hint.clear").to(this.clearHints.bind(this));
    receiver.route("hint.getElement").to(this.getElement.bind(this));
    receiver.route("hint.focus").to(this.focusElement.bind(this));
    receiver.route("hint.click").to(this.clickElement.bind(this));
  }

  constructor(
    @inject(HintUseCase)
    private readonly hintUseCase: HintUseCase,
  ) {}

  async lookupTargets({
    cssSelector,
    viewSize,
    framePosition,
  }: {
    cssSelector: string;
    viewSize: { width: number; height: number };
    framePosition: { x: number; y: number };
  }): Promise<{ elements: string[] }> {
    const ids = await this.hintUseCase.lookupTargets(
      cssSelector,
      viewSize,
      framePosition,
    );
    return { elements: ids };
  }

  async assignTags({
    elementTags,
  }: {
    elementTags: Record<string, string>;
  }): Promise<void> {
    await this.hintUseCase.assignTags(elementTags);
  }

  async showHints({ elements }: { elements: string[] }): Promise<void> {
    await this.hintUseCase.showHints(elements);
  }

  async clearHints(): Promise<void> {
    return this.hintUseCase.clearHints();
  }

  async getElement({
    element,
  }: {
    element: string;
  }): Promise<HTMLElementType | undefined> {
    return this.hintUseCase.getElement(element);
  }

  async focusElement({ element }: { element: string }): Promise<void> {
    this.hintUseCase.focusElement(element);
  }

  async clickElement({ element }: { element: string }): Promise<void> {
    this.hintUseCase.clickElement(element);
  }
}
