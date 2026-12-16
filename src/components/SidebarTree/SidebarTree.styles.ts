import styled from "@emotion/styled";
import { Tree } from "antd";
import { colors } from "../../styles/colors";
import { getBorder3x2 } from "../../styles/borders";

export const StyledTree = styled(Tree)`
  position: relative;
  background: transparent;

  .ant-tree-list-holder-inner {
    width: 100%;
  }

  .ant-tree-treenode {
    width: 100%;
    box-sizing: border-box;
  }

  .ant-tree-node-content-wrapper {
    border-radius: 0 !important;
    padding: 2px 8px !important;
    transition: none !important;
    color: ${colors.black.default};
    font-size: 16px;
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0;
    box-sizing: border-box;
    cursor: inherit;
    ${getBorder3x2(1, "transparent", "transparent")}

    &:hover {
      background-color: ${colors.yellow.light} !important;
      color: ${colors.black.default} !important;
      ${getBorder3x2(1, colors.yellow.darker, colors.yellow.light)}

      .ant-tree-iconEle svg,
      .ant-tree-iconEle svg * {
        fill: ${colors.white.default} !important;
      }
    }
  }

  .ant-tree-node-selected {
    background-color: ${colors.violet.darker} !important;
    color: ${colors.white.violet} !important;
    ${getBorder3x2(1, colors.violet.darker, colors.violet.darker)}

    .ant-tree-iconEle svg,
    .ant-tree-iconEle svg * {
      fill: ${colors.white.default} !important;
    }

    &:hover {
      background-color: ${colors.violet.default} !important;
      color: ${colors.white.default} !important;
      ${getBorder3x2(1, colors.violet.dark, colors.violet.default)}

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
    flex-shrink: 0;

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

  .ant-tree-title {
    display: flex;
    flex: 1;
    min-width: 0 !important;
    width: 100%;
    cursor: inherit;
  }

  .ant-tree-title > div,
  .ant-tree-title > div > div {
    display: flex;
    flex: 1;
    min-width: 0;
    align-items: center;
  }
`;

export const TreeNodeContent = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
`;

export const TreeNodeIcon = styled.span`
  display: inline-flex;
  flex-shrink: 0;
`;

export const TreeNodeLabel = styled.span`
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;
