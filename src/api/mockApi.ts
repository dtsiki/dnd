import { rawTreeData, rawWindowData } from "../data/mockData";
import { FileModel } from "../models/FileModel";

// Имитация реального сетевого запроса к API
export const fetchMockTreeData = async (): Promise<FileModel[]> => {
  // Здесь мог бы быть fetch('/api/tree')
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Превращаем сырые данные в модели
  return rawTreeData.map((item) => new FileModel(item));
};

export const fetchMockWindowData = async (): Promise<FileModel[]> => {
  // Здесь мог бы быть fetch('/api/window')
  await new Promise((resolve) => setTimeout(resolve, 500));

  return rawWindowData.map((item) => new FileModel(item));
};
