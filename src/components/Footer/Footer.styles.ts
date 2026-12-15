import styled from "@emotion/styled";
import { colors } from "../../styles/colors";

export const FooterWrapper = styled.footer`
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-top: 3px dotted ${colors.violet.default};
  flex-shrink: 0;
  gap: 5px;
  font-family: "Pixelify Sans", monospace;
`;

export const FooterLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: ${colors.black.default};
  font-size: 14px;
  text-decoration: none;
  padding: 0;
  transition: none;

  &:hover {
    color: ${colors.violet.default};
    text-decoration: underline;
  }

  &:active {
    color: ${colors.violet.darker};
  }
`;

export const FooterText = styled.div`
  color: ${colors.violet.default};
  font-size: 14px;
`;
