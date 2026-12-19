import { ShowAddBookmarkOperator } from "../impls/ShowAddBookmarkOperator";
import { ShowBufferCommandOperator } from "../impls/ShowBufferCommandOperator";
import { ShowCommandOperator } from "../impls/ShowCommandOperator";
import { ShowOpenCommandOperator } from "../impls/ShowOpenCommandOperator";
import { ShowTabOpenCommandOperator } from "../impls/ShowTabOpenCommandOperator";
import { ShowWinOpenCommandOperator } from "../impls/ShowWinOpenCommandOperator";

export const commandOperators = [
  ShowAddBookmarkOperator,
  ShowBufferCommandOperator,
  ShowCommandOperator,
  ShowOpenCommandOperator,
  ShowTabOpenCommandOperator,
  ShowWinOpenCommandOperator,
];
