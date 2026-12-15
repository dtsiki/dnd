import type { ISidebarTreeProps } from "./SidebarTree.types";
import { mapToTreeData } from "./SidebarTree.utils";
import { StyledTree } from "./SidebarTree.styles";
import { ArrowRight, ArrowDown } from "./TreeIcons";

export const SidebarTree = ({ items, onSelect }: ISidebarTreeProps) => {
  const treeData = mapToTreeData(items);

  return (
    <StyledTree
      defaultExpandAll
      treeData={treeData}
      onSelect={(selectedKeys) => {
        if (selectedKeys.length > 0) {
          onSelect(selectedKeys[0] as string);
        }
      }}
      switcherIcon={(nodeProps) => {
        if (nodeProps.isLeaf) return null;

        return nodeProps.expanded ? <ArrowDown /> : <ArrowRight />;
      }}
      style={{ fontSize: "18px" }}
      showIcon={true}
    />
  );
};
