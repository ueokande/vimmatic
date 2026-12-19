import { CancelOperator } from "../impls/CancelOperator";
import { DisableAddonOperator } from "../impls/DisableAddonOperator";
import { EnableAddonOperator } from "../impls/EnableAddonOperator";
import { FocusOperator } from "../impls/FocusOperator";
import { PasteOperator } from "../impls/PasteOperator";
import { RepeatLastOperator } from "../impls/RepeatLastOperator";
import { ToggleAddonOperator } from "../impls/ToggleAddonOperator";
import { YankOperator } from "../impls/YankOperator";

export const miscOperators = [
  CancelOperator,
  DisableAddonOperator,
  EnableAddonOperator,
  FocusOperator,
  PasteOperator,
  RepeatLastOperator,
  ToggleAddonOperator,
  YankOperator,
];
