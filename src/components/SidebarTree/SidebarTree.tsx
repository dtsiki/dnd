import { ReactNode, useMemo } from "react";
import type { ISidebarTreeProps } from "./SidebarTree.types";
import {
  StyledTree,
  TreeNodeContent,
  TreeNodeIcon,
  TreeNodeLabel,
} from "./SidebarTree.styles";
import { ArrowRight, ArrowDown } from "./TreeIcons";
import type { FileModel } from "../../models/FileModel";
import { DnDItem } from "../DnD/DnDItem/DnDItem";
import { DraggableItem } from "../DnD/DraggableItem/DraggableItem";
import { SidebarFileIcon } from "../FileIcon/FileIcon";
import { mapToTreeData } from "./SidebarTree.utils";
import { DataNode } from "antd/es/tree";

export const SidebarTree = ({ items, onSelect }: ISidebarTreeProps) => {
  const treeData = mapToTreeData(items);

  const itemsByKey = useMemo(() => {
    const map = new Map<string, FileModel>();

    const walk = (list: FileModel[]) => {
      list.forEach((it) => {
        map.set(it.getId(), it);
        walk(it.getChildren());
      });
    };

    walk(items);

    return map;
  }, [items]);

  return (
    <StyledTree
      defaultExpandAll
      treeData={treeData}
      onSelect={(keys) => {
        if (keys.length > 0) onSelect(keys[0] as string);
      }}
      titleRender={(node) => {
        if (!("key" in node) || !("title" in node)) return null;

        const dataNode = node as DataNode;
        const model = itemsByKey.get(dataNode.key as string);

        if (!model) return dataNode.title as ReactNode;

        const content = (
          <TreeNodeContent>
            <TreeNodeIcon>
              <SidebarFileIcon item={model} />
            </TreeNodeIcon>
            <TreeNodeLabel>{model.getName()}</TreeNodeLabel>
          </TreeNodeContent>
        );

        if (model.getType() === "folder") {
          return (
            <DnDItem model={model} origin="tree">
              {content}
            </DnDItem>
          );
        }

        return (
          <DraggableItem model={model} origin="tree">
            {content}
          </DraggableItem>
        );
      }}
      switcherIcon={(nodeProps) => {
        if (nodeProps.isLeaf) return null;

        return nodeProps.expanded ? <ArrowDown /> : <ArrowRight />;
      }}
      style={{ fontSize: "18px" }}
    />
  );
};
