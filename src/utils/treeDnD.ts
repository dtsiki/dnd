import { FileModel } from "../models/FileModel";

export const isDescendant = (
  ancestor: FileModel,
  targetId: string
): boolean => {
  for (const child of ancestor.getChildren()) {
    if (child.getId() === targetId) return true;
    if (isDescendant(child, targetId)) return true;
  }
  return false;
};

export const removeItem = (
  items: FileModel[],
  id: string
): { removed: FileModel | null; items: FileModel[] } => {
  let removed: FileModel | null = null;
  const newItems: FileModel[] = [];

  for (const item of items) {
    if (item.getId() === id) {
      removed = item;
      continue;
    }

    const children = item.getChildren();

    const { removed: childRemoved, items: newChildren } = removeItem(
      children,
      id
    );

    if (childRemoved) {
      removed = childRemoved;
      newItems.push(item.withChildren(newChildren));
    } else {
      newItems.push(item);
    }
  }

  return { removed, items: newItems };
};

export const addItemToFolder = (
  items: FileModel[],
  folderId: string,
  itemToAdd: FileModel
): { added: boolean; items: FileModel[] } => {
  let added = false;
  const newItems = items.map((item) => {
    if (item.getId() === folderId) {
      added = true;

      return item.withChildren([...item.getChildren(), itemToAdd]);
    }

    const result = addItemToFolder(item.getChildren(), folderId, itemToAdd);

    if (result.added) {
      added = true;

      return item.withChildren(result.items);
    }

    return item;
  });

  return { added, items: newItems };
};
