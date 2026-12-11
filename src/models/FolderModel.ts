export interface IFolderRawData {
  id: string;
  name: string;
  children?: IFolderRawData[];
}

export class FolderModel {
  private rawData: IFolderRawData;

  constructor(rawData: IFolderRawData) {
    this.rawData = rawData;
  }

  public getId(): string {
    return this.rawData.id;
  }

  public getName(): string {
    return this.rawData.name;
  }

  public getNestedFolders(): FolderModel[] {
    if (!this.rawData.children) {
      return [];
    }

    return this.rawData.children.map((child) => new FolderModel(child));
  }
}
