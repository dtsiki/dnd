import styled from "@emotion/styled";
import { colors } from "../../../styles/colors";

export const LoaderWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 40px 0;
`;

export const LoaderDot = styled.span<{ $delay: number }>`
  display: inline-block;
  width: 12px;
  height: 12px;
  background-color: ${colors.white.default};
  border: 2px solid ${colors.violet.default};
  animation: loader-blink 1.2s infinite ease-in-out;
  animation-delay: ${({ $delay }) => $delay}s;

  @keyframes loader-blink {
    0%,
    100% {
      background-color: ${colors.white.violet};
      transform: scale(1);
    }
    50% {
      background-color: ${colors.violet.lighter};
      transform: scale(0.7);
    }
  }
`;

export const LoaderText = styled.span`
  margin-left: 8px;
  font-family: "Pixelify Sans", monospace;
  font-size: 18px;
  color: ${colors.black.default};
`;
