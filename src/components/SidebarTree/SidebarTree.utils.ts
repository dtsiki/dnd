import type { DataNode } from "antd/es/tree";
import type { FileModel } from "../../models/FileModel";

export const mapToTreeData = (items: FileModel[]): DataNode[] => {
  return items.map((item) => {
    const children = item.getChildren();

    return {
      title: item.getName(),
      key: item.getId(),
      // isLeaf говорит Ant Design, что у этого элемента нет детей
      // Благодаря этому у файлов не будет стрелочки для раскрытия
      isLeaf: item.getType() === "file",
      children: children.length > 0 ? mapToTreeData(children) : undefined,
    };
  });
};
