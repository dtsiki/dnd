import { FileModel } from "../../models/FileModel";

export interface IFileIconProps {
  item: FileModel;
  size?: number;
  /** Если задан, то перекрывает цвет по умолчанию для всех типов иконок */
  color?: string;
}
