import { FileModel } from "../../models/FileModel";

/** Возвращает true, если target — потомок ancestor (рекурсивно) */
export const isDescendant = (
  ancestor: FileModel,
  target: FileModel
): boolean => {
  for (const child of ancestor.getChildren()) {
    if (child.getId() === target.getId()) return true;
    if (isDescendant(child, target)) return true;
  }
  return false;
};

/** Можно ли бросить draggingModel в targetModel */
export const canDrop = (
  draggingModel: FileModel,
  targetModel: FileModel
): boolean => {
  // нельзя в себя
  if (draggingModel.getId() === targetModel.getId()) return false;
  // нельзя в файл (файл — не контейнер)
  if (targetModel.getType() === "file") return false;
  // нельзя папку в собственного потомка (иначе цикл)
  if (
    draggingModel.getType() === "folder" &&
    isDescendant(draggingModel, targetModel)
  ) {
    return false;
  }
  return true;
};
