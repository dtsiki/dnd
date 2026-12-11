import { useState, useMemo } from "react";
import { FileModel } from "../models/FileModel";
import { findItemById } from "../utils/treeUtils";

export const useFileSystemNavigation = (treeItems: FileModel[] | null) => {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<FileModel | null>(null);

  const selectedItem = useMemo(() => {
    if (!selectedItemId || !treeItems) return null;

    return findItemById(treeItems, selectedItemId) || null;
  }, [selectedItemId, treeItems]);

  const displayedItems = useMemo(() => {
    if (!selectedItemId) return treeItems || [];

    if (!selectedItem) return [];

    return selectedItem.getChildren();
  }, [selectedItemId, selectedItem, treeItems]);

  const currentFolderName = useMemo(() => {
    return selectedItem ? selectedItem.getName() : "Рабочий стол";
  }, [selectedItem]);

  const resetSelection = () => {
    setSelectedItemId(null);
    setSelectedFile(null);
  };

  const handleItemClick = (itemId: string) => {
    if (!treeItems) return;

    const item = findItemById(treeItems, itemId);

    if (item) {
      if (item.getType() === "folder") {
        setSelectedFile(null);
        setSelectedItemId(item.getId());
      } else {
        setSelectedFile(item);
      }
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

  const clearSelectedFile = () => setSelectedFile(null);

  return {
    selectedItemId,
    selectedItem,
    displayedItems,
    currentFolderName,
    selectedFile,
    handleItemClick,
    handleGridItemClick,
    resetSelection,
    clearSelectedFile,
  };
};
