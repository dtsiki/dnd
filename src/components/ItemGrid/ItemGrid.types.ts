import type { FileModel } from "../../models/FileModel";

export interface IItemGridProps {
  items: FileModel[];
  onItemClick?: (item: FileModel) => void;
}
