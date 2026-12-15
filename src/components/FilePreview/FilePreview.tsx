import type {} from "../../models/FileModel";
import { IFilePreviewProps } from "./FilePreview.types";
import { StyledModal } from "./FilePreview.styles";
import { CloseIcon } from "./CloseIcon";
import { GridFileIcon } from "../FileIcon/FileIcon";

export const FilePreview = ({ file, onClose }: IFilePreviewProps) => {
  return (
    <StyledModal
      title={`${file?.getFullName()} [File Preview]`}
      open={!!file}
      onCancel={onClose}
      footer={null}
      closeIcon={<CloseIcon />}
    >
      {file && (
        <div style={{ textAlign: "center", padding: "24px 0" }}>
          <GridFileIcon item={file} size={124} />
          <p style={{ color: "#8c8c8c", fontSize: "12px" }}>
            A file viewer could be here, but this is just a demo placeholder
          </p>
        </div>
      )}
    </StyledModal>
  );
};
