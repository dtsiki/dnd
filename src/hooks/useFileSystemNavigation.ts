import { useCallback, useEffect, useMemo, useState } from "react";
import type { FileModel } from "../models/FileModel";
import { removeItem, addItemToFolder } from "../utils/treeDnD";
import { findItemById } from "../utils/tree";

export const useFileSystemNavigation = (fetchedTree: FileModel[] | null) => {
  const [treeItems, setTreeItems] = useState<FileModel[]>(fetchedTree || []);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<FileModel | null>(null);

  useEffect(() => {
    if (fetchedTree) setTreeItems(fetchedTree);
  }, [fetchedTree]);

  const selectedItem = useMemo(() => {
    if (!selectedItemId) return null;
    return findItemById(treeItems, selectedItemId) || null;
  }, [selectedItemId, treeItems]);

  const displayedItems = useMemo(() => {
    if (!selectedItemId) return treeItems;
    if (!selectedItem) return [];
    return selectedItem.getChildren();
  }, [selectedItemId, selectedItem, treeItems]);

  const currentFolderName = useMemo(
    () => (selectedItem ? selectedItem.getName() : "Desktop"),
    [selectedItem]
  );

  const handleItemClick = (itemId: string) => {
    const item = findItemById(treeItems, itemId);

    if (!item) return;

    if (item.getType() === "folder") {
      setSelectedFile(null);
      setSelectedItemId(item.getId());
    } else {
      setSelectedFile(item);
    }
  };

  const handleGridItemClick = (item: FileModel) => {
    if (item.getType() === "folder") {
      setSelectedFile(null);
      setSelectedItemId(item.getId());
    } else {
      setSelectedFile(item);
    }
  };

  const moveItem = useCallback((fromId: string, toId: string) => {
    setTreeItems((prev) => {
      const target = findItemById(prev, toId);
      if (!target || target.getType() !== "folder") return prev;

      const { removed, items: withoutSource } = removeItem(prev, fromId);
      if (!removed) return prev;

      const { added, items: result } = addItemToFolder(
        withoutSource,
        toId,
        removed
      );

      if (!added) return prev;

      return result;
    });
  }, []);

  const resetSelection = () => {
    setSelectedItemId(null);
    setSelectedFile(null);
  };
  const clearSelectedFile = () => setSelectedFile(null);

  return {
    treeItems,
    selectedItemId,
    selectedItem,
    displayedItems,
    currentFolderName,
    selectedFile,
    handleItemClick,
    handleGridItemClick,
    moveItem,
    resetSelection,
    clearSelectedFile,
  };
};
