import { FindNextOperator } from "../impls/FindNextOperator";
import { FindPrevOperator } from "../impls/FindPrevOperator";
import { NavigateHistoryNextOperator } from "../impls/NavigateHistoryNextOperator";
import { NavigateHistoryPrevOperator } from "../impls/NavigateHistoryPrevOperator";
import { NavigateLinkNextOperator } from "../impls/NavigateLinkNextOperator";
import { NavigateLinkPrevOperator } from "../impls/NavigateLinkPrevOperator";
import { NavigateParentOperator } from "../impls/NavigateParentOperator";
import { NavigateRootOperator } from "../impls/NavigateRootOperator";
import { OpenHomeOperator } from "../impls/OpenHomeOperator";
import { OpenSourceOperator } from "../impls/OpenSourceOperator";
import { StartFindOperator } from "../impls/StartFindOperator";
import { StartJumpMarkOperator } from "../impls/StartJumpMarkOperator";
import { StartSetMarkOperator } from "../impls/StartSetMarkOperator";

export const navigationOperators = [
  FindNextOperator,
  FindPrevOperator,
  NavigateHistoryNextOperator,
  NavigateHistoryPrevOperator,
  NavigateLinkNextOperator,
  NavigateLinkPrevOperator,
  NavigateParentOperator,
  NavigateRootOperator,
  OpenHomeOperator,
  OpenSourceOperator,
  StartFindOperator,
  StartJumpMarkOperator,
  StartSetMarkOperator,
];
