import styled from "@emotion/styled";
import { Layout } from "antd";

const { Sider, Content } = Layout;

export const StyledSider = styled(Sider)`
  background-color: #ffffff !important;
  border-right: 1px solid #f0f0f0;
  padding: 16px;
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
