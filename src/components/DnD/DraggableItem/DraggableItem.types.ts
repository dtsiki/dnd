import type { ReactNode } from "react";
import type { FileModel } from "../../../models/FileModel";
import { TDragOrigin } from "../DnD.types";

export type TDragData = {
  model: FileModel;
  origin: string;
};

export interface IDraggableItemProps {
  model: FileModel;
  origin: TDragOrigin;
  children: ReactNode;
}
