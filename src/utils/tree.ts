import { FileModel } from "../models/FileModel";

export const findItemById = (
  items: FileModel[],
  id: string
): FileModel | undefined => {
  for (const item of items) {
    if (item.getId() === id) {
      return item;
    }

    const children = item.getChildren();

    if (children.length > 0) {
      const found = findItemById(children, id);

      if (found) return found;
    }
  }

  return undefined;
};
