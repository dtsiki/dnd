import {
  Layout,
  Typography,
  Spin,
  Alert,
  Empty,
  Breadcrumb,
  Button,
  Modal,
} from "antd";
import { FileTextOutlined } from "@ant-design/icons";
import { StyledSider, StyledContent } from "./Dashboard.styles";
import { useFetch } from "../../hooks/useFetch";
import { fetchMockTreeData } from "../../api/mockApi";
import { FileModel } from "../../models/FileModel";
import { SidebarTree } from "../SidebarTree/SidebarTree";
import { ItemGrid } from "../ItemGrid/ItemGrid";
import { useFileSystemNavigation } from "../../hooks/useFileSystemNavigation";
import { useState } from "react";
import { findItemById } from "../../utils/treeUtils";

const { Header } = Layout;
const { Title } = Typography;

export const Dashboard = () => {
  const {
    data: treeItems,
    isLoading,
    error,
  } = useFetch<FileModel[]>(fetchMockTreeData);

  const {
    selectedItemId,
    selectedItem,
    displayedItems,
    currentFolderName,
    selectedFile,
    handleItemClick,
    handleGridItemClick,
    resetSelection,
    clearSelectedFile,
  } = useFileSystemNavigation(treeItems);

  return (
    <Layout style={{ height: "100vh" }}>
      <Header
        style={{
          background: "#fff",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          borderBottom: "1px solid #f0f0f0",
        }}
      >
        <Title level={4} style={{ margin: 0 }}>
          <code>@dnd-kit</code> Drag-and-Drop UI Demo
        </Title>
      </Header>

      <Layout>
        <StyledSider width={300}>
          {isLoading && (
            <Spin style={{ margin: "40px auto", display: "block" }} />
          )}
          {error && (
            <Alert title="Ошибка" description={error.message} type="error" />
          )}
          {!isLoading && !error && treeItems && (
            <SidebarTree items={treeItems} onSelect={handleItemClick} />
          )}
        </StyledSider>

        <StyledContent>
          <div
            style={{
              marginBottom: "24px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <Breadcrumb
              items={[
                { title: "Рабочий стол" },
                ...(selectedItem ? [{ title: currentFolderName }] : []),
              ]}
            />
            {selectedItemId && (
              <Button size="small" onClick={resetSelection}>
                В корень
              </Button>
            )}
          </div>

          {isLoading && (
            <Spin style={{ margin: "40px auto", display: "block" }} />
          )}

          {!isLoading && displayedItems.length === 0 && (
            <Empty
              description={
                selectedItem?.getType() === "file"
                  ? "Это файл, а не папка"
                  : "Папка пуста"
              }
            />
          )}

          {!isLoading && displayedItems.length > 0 && (
            <ItemGrid
              items={displayedItems}
              onItemClick={handleGridItemClick}
            />
          )}
        </StyledContent>
      </Layout>
      <Modal
        title="Просмотр файла"
        open={!!selectedFile}
        onCancel={clearSelectedFile}
        footer={null}
      >
        {selectedFile && (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <FileTextOutlined style={{ fontSize: "64px", color: "#1890ff" }} />
            <h3 style={{ marginTop: "16px" }}>{selectedFile.getName()}</h3>
            <p style={{ color: "#8c8c8c", fontSize: "12px" }}>
              Здесь мог бы быть просмотрщик файлов, но это просто демо-заглушка.
            </p>
          </div>
        )}
      </Modal>
    </Layout>
  );
};
