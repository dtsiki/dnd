import type { ReactNode } from "react";
import type { FileModel } from "../../../models/FileModel";

export interface IDroppableAreaProps {
  id: string;
  children: ReactNode;
  /** Модель, в которую можно бросить. Если undefined — это корневая зона т.е. бросать можно без проверок */
  model?: FileModel;
}
