import { Card } from "antd";
import styled from "@emotion/styled";
import { getBorder3x2 } from "../../styles/borders";
import { colors } from "../../styles/colors";

export const StyledCard = styled(Card)`
  cursor: pointer;
  background-color: ${colors.white.default};
  transition: all 0.1s ease;
  border: 0;
  width: 100%;

  ${getBorder3x2(2, colors.grey.lighter, colors.white.default)}

  &:hover {
    transform: scale(1.05);
    ${getBorder3x2(2, colors.violet.default, colors.white.default)}
  }
`;

export const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0;
  padding: 0;
`;

export const CardTitle = styled.div`
  margin-top: 10px;
  text-align: center;
  word-break: break-word;
  font-size: 16px;
`;
