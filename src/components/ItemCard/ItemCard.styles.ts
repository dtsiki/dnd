import { Card } from "antd";
import styled from "@emotion/styled";

export const StyledCard = styled(Card)`
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

export const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px 0;
`;
