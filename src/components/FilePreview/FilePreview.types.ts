import { FileModel } from "../../models/FileModel";

export interface IFilePreviewProps {
  file: FileModel | null;
  onClose: () => void;
}
