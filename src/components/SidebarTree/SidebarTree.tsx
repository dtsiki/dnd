import { Tree } from "antd";
import type { ISidebarTreeProps } from "./SidebarTree.types";
import { mapToTreeData } from "./SidebarTree.utils";

export const SidebarTree = ({ items, onSelect }: ISidebarTreeProps) => {
  const treeData = mapToTreeData(items);

  return (
    <Tree
      defaultExpandAll
      treeData={treeData}
      onSelect={(selectedKeys) => {
        if (selectedKeys.length > 0) {
          onSelect(selectedKeys[0] as string);
        }
      }}
      style={{ fontSize: "14px" }}
    />
  );
};
