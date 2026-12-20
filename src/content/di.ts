import "./messaging/WindowMessageListener";
import "./messaging/ContentMessageListener";
import { buildProviderModule } from "@inversifyjs/binding-decorators";
import { Container } from "inversify";
import {
  BackgroundMessageSender,
  newSender as newBackgroundMessageSender,
} from "./client/BackgroundMessageSender";
import {
  newSender as newWindowMessageSender,
  WindowMessageSender,
} from "./client/WindowMessageSender";
import { ConsoleFrameController } from "./controllers/ConsoleFrameController";
import { TopFrameController } from "./controllers/TopFrameController";
import { WindowRoutes } from "./messaging/WindowRoutes";

import "./client/AddonEnabledClient";
import "./client/BackgroundKeyClient";
import "./client/OperationClient";
import "./client/SettingClient";
import "./client/TopFrameClient";
import "./presenters/ConsoleFramePresenter";
import "./presenters/FindPresenter";
import "./presenters/FocusPresenter";
import "./presenters/HintPresenter";
import "./presenters/NavigationPresenter";
import "./presenters/ReadyStatusPresenter";
import "./presenters/ScrollPresenter";
import "./repositories/AddonEnabledRepository";
import "./repositories/AddressRepository";
import "./repositories/FrameIdRepository";
import "./repositories/KeymapRepository";
import "./repositories/ModeRepository";
import "./repositories/SettingRepository";

const container = new Container({ autobind: true });

container.load(buildProviderModule());

container
  .bind(BackgroundMessageSender)
  .toConstantValue(newBackgroundMessageSender());
container
  .bind(WindowMessageSender)
  .toConstantValue(newWindowMessageSender(window.top!));

container.bind(WindowRoutes).to(ConsoleFrameController);
container.bind(WindowRoutes).to(TopFrameController);

export { container };
