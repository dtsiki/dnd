import type { TItemType, IFileRawData } from "./types";

export class FileModel {
  private rawData: IFileRawData;

  constructor(rawData: IFileRawData) {
    this.rawData = rawData;
  }

  public getId(): string {
    return this.rawData.id;
  }

  public getName(): string {
    return this.rawData.name;
  }

  public getType(): TItemType {
    return this.rawData.type;
  }

  public getExtension(): string | undefined {
    return this.rawData.extension;
  }

  public getChildren(): FileModel[] {
    if (!this.rawData.children) return [];

    return this.rawData.children.map((child) => new FileModel(child));
  }

  public getFullName(): string {
    if (this.rawData.type === "file" && this.rawData.extension) {
      return `${this.rawData.name}.${this.rawData.extension}`;
    }

    return this.rawData.name;
  }

  public withChildren(children: FileModel[]): FileModel {
    return new FileModel({
      ...this.rawData,
      children: children.map((c) => c.rawData),
    });
  }
}
