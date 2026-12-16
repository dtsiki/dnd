import styled from "@emotion/styled";
import { colors } from "../../../styles/colors";
import { getBorder3x2 } from "../../../styles/borders";

export const DroppableWrapper = styled.div<{
  $isOver: boolean;
  $isDisabled: boolean;
  $isDragActive: boolean;
}>`
  position: relative;
  transition: none;

  cursor: ${({ $isDragActive, $isDisabled }) =>
    !$isDragActive ? "inherit" : $isDisabled ? "not-allowed" : "grabbing"};

  ${({ $isOver, $isDisabled }) =>
    $isOver &&
    !$isDisabled &&
    `
    &::after {
      content: '';
      position: absolute;
      inset: -3px;
      pointer-events: none;
      z-index: 5;
      ${getBorder3x2(2, colors.violet.default, colors.white.default)}
    }
  `}
`;
