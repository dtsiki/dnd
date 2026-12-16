import type { DataNode } from "antd/es/tree";
import type { FileModel } from "../../models/FileModel";

export const mapToTreeData = (items: FileModel[]): DataNode[] =>
  items.map((item) => {
    const children = item.getChildren();
    return {
      title: item.getName(),
      key: item.getId(),
      isLeaf: item.getType() === "file",
      children: children.length > 0 ? mapToTreeData(children) : undefined,
    };
  });
