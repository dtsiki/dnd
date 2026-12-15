import type { IFileRawData } from "../models/types";

export const rawTreeData: IFileRawData[] = [
  {
    id: "folder-1",
    name: "Documents",
    type: "folder",
    children: [
      {
        id: "folder-1-file-1",
        name: "Tickets",
        type: "file",
        extension: "pdf",
      },
      {
        id: "folder-1-file-2",
        name: "Passport",
        type: "file",
        extension: "jpg",
      },
      {
        id: "folder-1-file-3",
        name: "CV",
        type: "file",
        extension: "docx",
      },
    ],
  },
  {
    id: "folder-2",
    name: "Projects",
    type: "folder",
    children: [
      {
        id: "folder-2-1",
        name: "dtsiki.github.io",
        type: "folder",
        children: [
          {
            id: "folder-2-1-1",
            name: "Blog",
            type: "folder",
            children: [
              {
                id: "folder-2-1-1-file-1",
                name: "Promises",
                type: "file",
                extension: "pdf",
              },
              {
                id: "folder-2-1-1-file-2",
                name: "Promises Collection",
                type: "file",
                extension: "pdf",
              },
              {
                id: "folder-2-1-1-file-3",
                name: "How to improve your skills",
                type: "file",
                extension: "pdf",
              },
              {
                id: "folder-2-1-1-file-4",
                name: "Semantic Markup for the Little Ones",
                type: "file",
                extension: "pdf",
              },
              {
                id: "folder-2-1-1-file-5",
                name: "React Drag and Drop",
                type: "file",
                extension: "pdf",
              },
            ],
          },
        ],
      },
      { id: "folder-2-2", name: "Drag-and-Drop Demo", type: "folder" },
    ],
  },
  {
    id: "folder-3",
    name: "Pictures",
    type: "folder",
    children: [
      {
        id: "folder-3-file-1",
        name: "me",
        type: "file",
        extension: "png",
      },
    ],
  },
  {
    id: "folder-4",
    name: "Memes",
    type: "folder",
    children: [
      {
        id: "folder-4-file-1",
        name: "confused",
        type: "file",
        extension: "gif",
      },
      {
        id: "folder-4-file-2",
        name: "hmmm",
        type: "file",
        extension: "gif",
      },
      {
        id: "folder-4-file-3",
        name: "It's wednesday my dudes",
        type: "file",
        extension: "jpg",
      },
    ],
  },
];
