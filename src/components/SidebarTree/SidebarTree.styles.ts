import styled from "@emotion/styled";
import { Tree } from "antd";
import { colors } from "../../styles/colors";

export const StyledTree = styled(Tree)`
  background: transparent;

  .ant-tree-node-content-wrapper {
    border-radius: 0 !important;
    padding: 2px 8px !important;
    transition: none !important;
    color: ${colors.black.default};
    font-size: 16px;

    &:hover {
      background-color: ${colors.violet.default} !important;
      color: ${colors.white.default} !important;

      .ant-tree-iconEle svg,
      .ant-tree-iconEle svg * {
        fill: ${colors.white.default} !important;
      }
    }
  }

  .ant-tree-node-selected {
    background-color: ${colors.violet.darker} !important;
    color: ${colors.white.violet} !important;

    .ant-tree-iconEle svg,
    .ant-tree-iconEle svg * {
      fill: ${colors.white.default} !important;
    }

    &:hover {
      background-color: ${colors.violet.default} !important;
      color: ${colors.white.default} !important;

      .ant-tree-iconEle svg,
      .ant-tree-iconEle svg * {
        fill: ${colors.white.default} !important;
      }
    }
  }

  .ant-tree-switcher {
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${colors.black.default};

    .ant-tree-switcher-loading-icon {
      display: none;
    }
  }

  .ant-tree-indent-unit {
    width: 16px;
  }

  .ant-tree-iconEle {
    margin-right: 10px;
    display: inline-flex;
    align-items: center;
  }
`;
