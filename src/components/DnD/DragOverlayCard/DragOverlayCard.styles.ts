import styled from "@emotion/styled";
import { colors } from "../../../styles/colors";
import { getBorder3x2 } from "../../../styles/borders";

export const Card = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 10px;
  background-color: ${colors.white.default};
  border: 0;
  font-family: "Pixelify Sans", monospace;
  font-size: 16px;
  color: ${colors.violet.default};
  pointer-events: none;
  user-select: none;
  max-width: 260px;
  ${getBorder3x2(2, colors.violet.default, colors.white.default)};
  opacity: 0.75;
`;

export const Title = styled.div`
  color: ${colors.violet.ghost};
`;
