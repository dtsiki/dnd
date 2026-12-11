import { FileModel } from "../../models/FileModel";
import {
  FolderFilled,
  FilePdfOutlined,
  FileImageOutlined,
  FileTextOutlined,
  FileOutlined,
  FileZipOutlined,
} from "@ant-design/icons";

export const getIcon = (item: FileModel) => {
  if (item.getType() === "folder") {
    return <FolderFilled style={{ fontSize: "48px", color: "#ffca28" }} />;
  }

  const ext = item.getExtension();

  switch (ext) {
    case "pdf":
      return <FilePdfOutlined style={{ fontSize: "48px", color: "#ff4d4f" }} />;
    case "png":
    case "jpg":
      return (
        <FileImageOutlined style={{ fontSize: "48px", color: "#52c41a" }} />
      );
    case "zip":
      return <FileZipOutlined style={{ fontSize: "48px", color: "#faad14" }} />;
    case "txt":
    case "docx":
      return (
        <FileTextOutlined style={{ fontSize: "48px", color: "#1890ff" }} />
      );
    default:
      return <FileOutlined style={{ fontSize: "48px", color: "#8c8c8c" }} />;
  }
};
