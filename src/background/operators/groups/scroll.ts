import { HorizontalScrollOperator } from "../impls/HorizontalScrollOperator";
import { PageScrollOperator } from "../impls/PageScrollOperator";
import { ScrollToBottomOperator } from "../impls/ScrollToBottomOperator";
import { ScrollToEndOperator } from "../impls/ScrollToEndOperator";
import { ScrollToHomeOperator } from "../impls/ScrollToHomeOperator";
import { ScrollToTopOperator } from "../impls/ScrollToTopOperator";
import { VerticalScrollOperator } from "../impls/VerticalScrollOperator";
import { ZoomInOperator } from "../impls/ZoomInOperator";
import { ZoomOutOperator } from "../impls/ZoomOutOperator";
import { ZoomResetOperator } from "../impls/ZoomResetOperator";

export const scrollOperators = [
  HorizontalScrollOperator,
  PageScrollOperator,
  ScrollToBottomOperator,
  ScrollToEndOperator,
  ScrollToHomeOperator,
  ScrollToTopOperator,
  VerticalScrollOperator,
  ZoomInOperator,
  ZoomOutOperator,
  ZoomResetOperator,
];
