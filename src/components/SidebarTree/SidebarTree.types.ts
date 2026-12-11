import type { FileModel } from "../../models/FileModel";

export interface ISidebarTreeProps {
  items: FileModel[];
  onSelect: (folderId: string) => void;
}
