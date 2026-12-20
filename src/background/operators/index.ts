import "./impls/CancelOperator";
import "./impls/CloseTabOperator";
import "./impls/CloseTabRightOperator";
import "./impls/DisableAddonOperator";
import "./impls/DuplicateTabOperator";
import "./impls/EnableAddonOperator";
import "./impls/FindNextOperator";
import "./impls/FindPrevOperator";
import "./impls/FocusOperator";
import "./impls/HorizontalScrollOperator";
import "./impls/NavigateHistoryNextOperator";
import "./impls/NavigateHistoryPrevOperator";
import "./impls/NavigateLinkNextOperator";
import "./impls/NavigateLinkPrevOperator";
import "./impls/NavigateParentOperator";
import "./impls/NavigateRootOperator";
import "./impls/OpenCommandHintOperator";
import "./impls/OpenHintOperator";
import "./impls/OpenHomeOperator";
import "./impls/OpenImageHintOperator";
import "./impls/OpenSourceHintOperator";
import "./impls/OpenSourceOperator";
import "./impls/PageScrollOperator";
import "./impls/PasteOperator";
import "./impls/PinTabOperator";
import "./impls/QuickHintOperator";
import "./impls/ReloadTabOperator";
import "./impls/ReopenTabOperator";
import "./impls/RepeatLastOperator";
import "./impls/ScrollToBottomOperator";
import "./impls/ScrollToEndOperator";
import "./impls/ScrollToHomeOperator";
import "./impls/ScrollToTopOperator";
import "./impls/SelectFirstTabOperator";
import "./impls/SelectLastTabOperator";
import "./impls/SelectPreviousSelectedTabOperator";
import "./impls/SelectTabNextOperator";
import "./impls/SelectTabPrevOperator";
import "./impls/ShowAddBookmarkOperator";
import "./impls/ShowBufferCommandOperator";
import "./impls/ShowCommandOperator";
import "./impls/ShowOpenCommandOperator";
import "./impls/ShowTabOpenCommandOperator";
import "./impls/ShowWinOpenCommandOperator";
import "./impls/StartFindOperator";
import "./impls/StartFollowOperator";
import "./impls/StartJumpMarkOperator";
import "./impls/StartSetMarkOperator";
import "./impls/TabopenCommandHintOperator";
import "./impls/TabopenHintOperator";
import "./impls/ToggleAddonOperator";
import "./impls/TogglePinnedTabOperator";
import "./impls/ToggleReaderOperator";
import "./impls/UnpinTabOperator";
import "./impls/VerticalScrollOperator";
import "./impls/WinopenCommandHintOperator";
import "./impls/WinopenHintOperator";
import "./impls/YankLinkTextOperator";
import "./impls/YankOperator";
import "./impls/YankURLHintOperator";
import "./impls/ZoomInOperator";
import "./impls/ZoomOutOperator";
import "./impls/ZoomResetOperator";
import { injectable, multiInject } from "inversify";
import type { OperatorRegistry } from "./OperatorRegistry";
import { Operator } from "./types";

@injectable()
export class OperatorRegistration {
  constructor(@multiInject(Operator) private readonly operators: Operator[]) {}

  registerInto(registry: OperatorRegistry): void {
    for (const operator of this.operators) registry.register(operator);
  }
}
