import styled from "@emotion/styled";

export const DraggableWrapper = styled.div<{
  $isDragging: boolean;
  $isDragActive: boolean;
  $isFolder: boolean;
}>`
  cursor: ${({ $isDragging, $isDragActive, $isFolder }) =>
    $isDragging
      ? "grabbing"
      : $isDragActive
      ? $isFolder
        ? "inherit"
        : "not-allowed"
      : "grab"};
  opacity: ${({ $isDragging }) => ($isDragging ? 0.4 : 1)};
  touch-action: none;
  user-select: none;
  transition: none;
`;
