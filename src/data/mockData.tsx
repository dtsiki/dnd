import type { IFileRawData } from "../models/types";

export const rawTreeData: IFileRawData[] = [
  {
    id: "f1",
    name: "Документы",
    type: "folder",
    children: [
      { id: "file-1", name: "Паспорт.pdf", type: "file", extension: "pdf" },
      { id: "file-2", name: "ИНН.jpg", type: "file", extension: "jpg" },
      { id: "file-3", name: "Дипломы.pdf", type: "file", extension: "pdf" },
      { id: "file-4", name: "СНИЛС.jpg", type: "file", extension: "jpg" },

      {
        id: "f1-1",
        name: "Архив",
        type: "folder",
        children: [
          {
            id: "file-5",
            name: "Старый_проект.zip",
            type: "file",
            extension: "zip",
          },
        ],
      },
    ],
  },
  {
    id: "f2",
    name: "Проекты",
    type: "folder",
    children: [
      { id: "file-6", name: "App.tsx", type: "file", extension: "tsx" },
      { id: "file-7", name: "styles.css", type: "file", extension: "css" },
    ],
  },
  {
    id: "f3",
    name: "Картинки",
    type: "folder",
    children: [
      { id: "file-8", name: "Аватар.png", type: "file", extension: "png" },
    ],
  },
];

export const rawWindowData: IFileRawData[] = [
  { id: "w1", name: "Мои файлы", type: "folder", children: [] },
  { id: "file-9", name: "Заметки.txt", type: "file", extension: "txt" },
  { id: "file-10", name: "Скриншот.jpg", type: "file", extension: "jpg" },
];
