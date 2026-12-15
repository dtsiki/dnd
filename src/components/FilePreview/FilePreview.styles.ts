import styled from "@emotion/styled";
import { Modal } from "antd";
import { colors } from "../../styles/colors";
import { getBorder3x2 } from "../../styles/borders";

export const StyledModal = styled(Modal)`
  .ant-modal-container {
    padding: 0;
    ${getBorder3x2(3, colors.violet.default, colors.white.default)}
  }

  .ant-modal-content {
    padding: 0;
    background-color: ${colors.white.violet};
    border: 2px solid ${colors.black.default};
    border-radius: 0;
    box-shadow: 6px 6px 0 ${colors.black.default};
  }

  .ant-modal-header {
    background-color: ${colors.white.default};
    border-bottom: 3px dotted ${colors.violet.default};
    border-radius: 0;
    padding: 8px 40px 8px 16px; /* справа место под крестик */
    margin: 0;
  }

  .ant-modal-title {
    font-family: "Pixelify Sans", monospace;
    font-size: 18px;
    font-weight: normal;
    color: ${colors.violet.default};
    line-height: 24px;
    text-align: center;
  }

  .ant-modal-body {
    padding: 16px;
    background-color: ${colors.white.default};
  }

  .ant-modal-close {
    top: 6px;
    right: 8px;
    width: 26px;
    height: 26px;
    border: 0;
    border-radius: 0;
    background-color: transparent;
    color: ${colors.black.default};
    box-shadow: none;
    transition: none;

    &:hover {
      color: ${colors.violet.default} !important;
      background-color: transparent;
    }

    &:active {
      transform: translate(2px, 2px);
      box-shadow: none;
    }
  }

  .ant-modal-close-x {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    line-height: 1;
    width: 22px;
    height: 22px;
  }

  .ant-modal-close:focus-visible {
    outline: none;
    box-shadow: 2px 2px 0 ${colors.black.default},
      0 0 0 2px ${colors.violet.light};
  }
`;
