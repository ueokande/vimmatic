import { buildProviderModule } from "@inversifyjs/binding-decorators";
import { Container } from "inversify";
import { CommandRegistryFactory } from "./command";
import { CommandRegistry } from "./command/CommandRegistry";
import { registerOperators } from "./operators";
import {
  OperatorRegistry,
  OperatorRegistryImpl,
} from "./operators/OperatorRegistry";
import { createPropertyRegistry } from "./property";
import { PropertyRegistry } from "./property/PropertyRegistry";
import {
  BrowserSettingRepository,
  ChromeBrowserSettingRepositoryImpl,
  FirefoxBrowserSettingRepositoryImpl,
} from "./repositories/BrowserSettingRepository";
import {
  ChromeClipboardRepositoryImpl,
  ClipboardRepository,
  FirefoxClipboardRepositoryImpl,
} from "./repositories/ClipboardRepository";
import "./clients/AddonEnabledClient";
import "./clients/ConsoleClient";
import "./clients/ConsoleFrameClient";
import "./clients/ContentMessageClient";
import "./clients/FindClient";
import "./clients/FrameClient";
import "./clients/HintClient";
import "./clients/ModeClient";
import "./clients/NavigateClient";
import "./clients/TopFrameClient";
import "./hint/HintActionFactory";
import "./presenters/Notifier";
import "./presenters/TabPresenter";
import "./presenters/ToolbarPresenter";
import "./repositories/AddonEnabledRepository";
import "./repositories/FindHistoryRepository";
import "./repositories/FindRepository";
import "./repositories/HintRepository";
import "./repositories/LastSelectedTabRepository";
import "./repositories/MarkRepository";
import "./repositories/ModeRepository";
import "./repositories/ReadyFrameRepository";
import "./repositories/RepeatRepository";
import "./settings/PropertySettings";
import "./settings/SearchEngineSettings";
import "./settings/SettingsRepository";
import "./settings/StyleSettings";

const container = new Container({ autobind: true });

container.load(buildProviderModule());

if (process.env.BROWSER === "firefox") {
  container.bind(ClipboardRepository).to(FirefoxClipboardRepositoryImpl);
  container
    .bind(BrowserSettingRepository)
    .to(FirefoxBrowserSettingRepositoryImpl);
} else {
  container.bind(ClipboardRepository).to(ChromeClipboardRepositoryImpl);
  container
    .bind(BrowserSettingRepository)
    .to(ChromeBrowserSettingRepositoryImpl);
}
container.bind(PropertyRegistry).toConstantValue(createPropertyRegistry());
container
  .bind(CommandRegistry)
  .toConstantValue(container.get(CommandRegistryFactory).create());
// RepeatLastOperator needs the same registry while operators are being resolved.
const operatorRegistry = new OperatorRegistryImpl();
container.bind(OperatorRegistry).toConstantValue(operatorRegistry);
registerOperators(container, operatorRegistry);

export { container };
