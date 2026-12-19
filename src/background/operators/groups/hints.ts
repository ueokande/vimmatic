import { OpenCommandHintOperator } from "../impls/OpenCommandHintOperator";
import { OpenHintOperator } from "../impls/OpenHintOperator";
import { OpenImageHintOperator } from "../impls/OpenImageHintOperator";
import { OpenSourceHintOperator } from "../impls/OpenSourceHintOperator";
import { QuickHintOperator } from "../impls/QuickHintOperator";
import { SplitHintOperator } from "../impls/SplitHintOperator";
import { StartFollowOperator } from "../impls/StartFollowOperator";
import { TabopenCommandHintOperator } from "../impls/TabopenCommandHintOperator";
import { TabopenHintOperator } from "../impls/TabopenHintOperator";
import { WinopenCommandHintOperator } from "../impls/WinopenCommandHintOperator";
import { WinopenHintOperator } from "../impls/WinopenHintOperator";
import { YankLinkTextOperator } from "../impls/YankLinkTextOperator";
import { YankURLHintOperator } from "../impls/YankURLHintOperator";

export const hintOperators = [
  OpenCommandHintOperator,
  OpenHintOperator,
  OpenImageHintOperator,
  OpenSourceHintOperator,
  QuickHintOperator,
  SplitHintOperator,
  StartFollowOperator,
  TabopenCommandHintOperator,
  TabopenHintOperator,
  WinopenCommandHintOperator,
  WinopenHintOperator,
  YankLinkTextOperator,
  YankURLHintOperator,
];
