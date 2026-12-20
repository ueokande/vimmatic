import "./completion/BookmarkCompletionProvider";
import "./completion/HistoryCompletionProvider";
import "./completion/SearchEngineCompletionProvider";
import "./usecases/SettingsEventUseCase";
import "./usecases/AddonEnabledEventUseCase";
import "./messaging/BackgroundMessageListener";
import { buildProviderModule } from "@inversifyjs/binding-decorators";
import { Container } from "inversify";
import "./command";
import "./hint";
import {
  CommandRegistry,
  CommandRegistryImpl,
} from "./command/CommandRegistry";
import { OperatorRegistration } from "./operators";
import {
  OperatorRegistry,
  OperatorRegistryImpl,
} from "./operators/OperatorRegistry";
import "./property";
import {
  PropertyRegistry,
  PropertyRegistryImpl,
} from "./property/PropertyRegistry";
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
container.bind(PropertyRegistry).to(PropertyRegistryImpl).inSingletonScope();
container.bind(CommandRegistry).to(CommandRegistryImpl).inSingletonScope();
// RepeatLastOperator needs the registry while the operator collection is resolved.
const registry = new OperatorRegistryImpl();
container.bind(OperatorRegistry).toConstantValue(registry);
container.get(OperatorRegistration).registerInto(registry);

export { container };
