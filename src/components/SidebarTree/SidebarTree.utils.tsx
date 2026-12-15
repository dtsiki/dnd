import type { DataNode } from "antd/es/tree";
import type { FileModel } from "../../models/FileModel";
import { SidebarFileIcon } from "../FileIcon/FileIcon";

export const mapToTreeData = (items: FileModel[]): DataNode[] => {
  return items.map((item) => {
    const children = item.getChildren();

    return {
      title: item.getFullName(),
      key: item.getId(),
      isLeaf: item.getType() === "file",
      children: children.length > 0 ? mapToTreeData(children) : undefined,
      icon: <SidebarFileIcon item={item} />,
    };
  });
};
