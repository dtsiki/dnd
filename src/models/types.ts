export type TItemType = "folder" | "file";

export interface IFileRawData {
  id: string;
  name: string;
  type: TItemType;
  extension?: string;
  children?: IFileRawData[];
}

export interface IDraggableItem {
  id: string;
  type: TItemType;
  name: string;
}
