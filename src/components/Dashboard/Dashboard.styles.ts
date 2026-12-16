import styled from "@emotion/styled";
import { Layout, Button } from "antd";
import { colors } from "../../styles/colors";
import { getBorder3x2, getBorder1x1 } from "../../styles/borders";

const { Sider, Content, Header } = Layout;

export const WindowWrapper = styled.div`
  width: 100%;
  height: 100vh;
  padding: 100px;
  background-color: ${colors.white.violet};
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const WindowContainer = styled.div`
  width: 100%;
  max-width: 1024px;
  height: 100%;
  background-color: ${colors.white.default};
  display: flex;
  flex-direction: column;
  ${getBorder3x2(3, colors.violet.default, colors.white.default)}
  margin: 0 !important;
  border-radius: 0;
  overflow: hidden;
`;

export const StyledSider = styled(Sider)`
  width: 300px;
  background-color: ${colors.white.default} !important;
  border-right: 1px solid #f0f0f0;
  padding: 20px;
  overflow-y: scroll;
  overflow-x: hidden;
`;

export const StyledContent = styled(Content)`
  background-color: #f5f7fa;
  padding: 24px;
  overflow-y: auto;
`;

export const PlaceholderBox = styled.div`
  border: 2px dashed #d9d9d9;
  border-radius: 8px;
  padding: 40px;
  text-align: center;
  color: #8c8c8c;
  background-color: #fafafa;
  height: 100%;
`;

export const StyledHeader = styled(Header)`
  background-color: ${colors.white.default};
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 3px dotted ${colors.violet.lighter};
`;

export const StyledFoldersNav = styled.div`
  display: flex;
  margin-bottom: 24px;
  align-items: center;
  gap: 16px;

  .ant-breadcrumb {
    font-size: 20px !important;
  }
`;

export const StyledBackButton = styled(Button)`
  height: auto;
  padding: 2px 5px;
  border: 0;
  box-shadow: none;
  background-color: ${colors.white.violet};
  color: ${colors.violet.default};
  font-size: 14px;
  text-transform: uppercase;
  transition: none;
  ${getBorder1x1(2, colors.violet.default)}
  margin: 0 !important;

  &:hover {
    border: 0 !important;
    box-shadow: none;
    outline: 0;
    background-color: ${colors.violet.default} !important;
    color: ${colors.white.violet} !important;
  }

  &:active {
    border: 0;
    box-shadow: none;
    outline: 0;
  }
`;
