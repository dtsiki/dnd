import type { FileModel } from "../../models/FileModel";

export type TDragOrigin = "tree" | "grid";

export type TDragData = {
  model: FileModel;
  origin: TDragOrigin;
};

export type TDropData = {
  model?: FileModel;
};
