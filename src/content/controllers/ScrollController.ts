import { provide } from "@inversifyjs/binding-decorators";
import { inject } from "inversify";
import type { ContentReceiver } from "../messaging/ContentRoutes";
import { ContentRoutes } from "../messaging/ContentRoutes";
import { ScrollPresenter } from "../presenters/ScrollPresenter";

@provide(ContentRoutes)
export class ScrollController implements ContentRoutes {
  registerContentRoutes(receiver: ContentReceiver) {
    receiver.route("scroll.vertically").to(this.scrollVertically.bind(this));
    receiver.route("scroll.horizonally").to(this.scrollHorizonally.bind(this));
    receiver.route("scroll.pages").to(this.scrollPages.bind(this));
    receiver.route("scroll.top").to(this.scrollToTop.bind(this));
    receiver.route("scroll.bottom").to(this.scrollToBottom.bind(this));
    receiver.route("scroll.home").to(this.scrollToHome.bind(this));
    receiver.route("scroll.end").to(this.scrollToEnd.bind(this));
    receiver.route("get.scroll").to(this.getScroll.bind(this));
    receiver.route("scroll.to").to(this.scrollTo.bind(this));
  }

  constructor(
    @inject(ScrollPresenter)
    private readonly scrollPresenter: ScrollPresenter,
  ) {}

  scrollVertically({ amount, smooth }: { amount: number; smooth: boolean }) {
    this.scrollPresenter.scrollVertically(amount, smooth);
  }

  scrollHorizonally({ amount, smooth }: { amount: number; smooth: boolean }) {
    this.scrollPresenter.scrollHorizonally(amount, smooth);
  }

  scrollPages({ amount, smooth }: { amount: number; smooth: boolean }) {
    this.scrollPresenter.scrollPages(amount, smooth);
  }

  scrollToTop({ smooth }: { smooth: boolean }) {
    this.scrollPresenter.scrollToTop(smooth);
  }

  scrollToBottom({ smooth }: { smooth: boolean }) {
    this.scrollPresenter.scrollToBottom(smooth);
  }

  scrollToHome({ smooth }: { smooth: boolean }) {
    this.scrollPresenter.scrollToHome(smooth);
  }

  scrollToEnd({ smooth }: { smooth: boolean }) {
    this.scrollPresenter.scrollToEnd(smooth);
  }

  scrollTo({ x, y, smooth }: { x: number; y: number; smooth: boolean }) {
    this.scrollPresenter.scrollTo(x, y, smooth);
  }

  getScroll(): Promise<{ x: number; y: number }> {
    return Promise.resolve(this.scrollPresenter.getScroll());
  }
}
