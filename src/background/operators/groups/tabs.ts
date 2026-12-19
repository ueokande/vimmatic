import { CloseTabOperator } from "../impls/CloseTabOperator";
import { CloseTabRightOperator } from "../impls/CloseTabRightOperator";
import { DuplicateTabOperator } from "../impls/DuplicateTabOperator";
import { PinTabOperator } from "../impls/PinTabOperator";
import { ReloadTabOperator } from "../impls/ReloadTabOperator";
import { ReopenTabOperator } from "../impls/ReopenTabOperator";
import { SelectFirstTabOperator } from "../impls/SelectFirstTabOperator";
import { SelectLastTabOperator } from "../impls/SelectLastTabOperator";
import { SelectPreviousSelectedTabOperator } from "../impls/SelectPreviousSelectedTabOperator";
import { SelectTabNextOperator } from "../impls/SelectTabNextOperator";
import { SelectTabPrevOperator } from "../impls/SelectTabPrevOperator";
import { TogglePinnedTabOperator } from "../impls/TogglePinnedTabOperator";
import { ToggleReaderOperator } from "../impls/ToggleReaderOperator";
import { UnpinTabOperator } from "../impls/UnpinTabOperator";

export const tabOperators = [
  CloseTabOperator,
  CloseTabRightOperator,
  DuplicateTabOperator,
  PinTabOperator,
  ReloadTabOperator,
  ReopenTabOperator,
  SelectFirstTabOperator,
  SelectLastTabOperator,
  SelectPreviousSelectedTabOperator,
  SelectTabNextOperator,
  SelectTabPrevOperator,
  TogglePinnedTabOperator,
  ToggleReaderOperator,
  UnpinTabOperator,
];
