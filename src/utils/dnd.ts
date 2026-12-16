import type { FileModel } from "../models/FileModel";
import { isDescendant } from "./treeDnD";

export const canDrop = (dragging: FileModel, target: FileModel): boolean => {
  if (dragging.getId() === target.getId()) return false; // в себя

  if (target.getType() === "file") return false; // в файл

  if (dragging.getType() === "folder" && isDescendant(dragging, target.getId()))
    return false; // в потомка

  return true;
};
