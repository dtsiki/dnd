import type { FileModel } from "../../models/FileModel";

export interface IItemCardProps {
  item: FileModel;
  onClick?: (item: FileModel) => void;
}
