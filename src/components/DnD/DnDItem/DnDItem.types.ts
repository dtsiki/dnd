import type { ReactNode } from "react";
import type { FileModel } from "../../../models/FileModel";
import { TDragOrigin } from "../DnD.types";

export interface IDnDItemProps {
  model: FileModel;
  origin: TDragOrigin;
  children: ReactNode;
}
