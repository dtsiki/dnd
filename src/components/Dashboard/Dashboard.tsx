import { Layout, Typography, Alert, Empty, Breadcrumb } from "antd";
import {
  StyledSider,
  StyledContent,
  WindowWrapper,
  WindowContainer,
  StyledHeader,
  StyledFoldersNav,
  StyledBackButton,
} from "./Dashboard.styles";
import { useFetch } from "../../hooks/useFetch";
import { fetchMockTreeData } from "../../api/mockApi";
import { FileModel } from "../../models/FileModel";
import { SidebarTree } from "../SidebarTree/SidebarTree";
import { ItemGrid } from "../ItemGrid/ItemGrid";
import { useFileSystemNavigation } from "../../hooks/useFileSystemNavigation";
import { colors } from "../../styles/colors";
import { Footer } from "../Footer/Footer";
import { FilePreview } from "../FilePreview/FilePreview";
import { Loader } from "../ui/Loader/Loader";
import { EmptyPlaceholderIcon } from "./EmptyPlaceholderIcon";
import { DnDContainer } from "../DnD/DnDContainer/DnDContainer";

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
    moveItem,
  } = useFileSystemNavigation(treeItems);

  return (
    <WindowWrapper>
      <WindowContainer>
        <StyledHeader>
          <Title
            level={4}
            style={{
              margin: 0,
              color: colors.violet.default,
              fontSize: "18px",
            }}
          >
            [Drag-and-Drop Demo]
          </Title>
        </StyledHeader>
        <DnDContainer onMove={moveItem}>
          <Layout>
            <StyledSider width={300}>
              {isLoading && <Loader />}
              {error && (
                <Alert title="Error" description={error.message} type="error" />
              )}
              {!isLoading && !error && treeItems && (
                <SidebarTree items={treeItems} onSelect={handleItemClick} />
              )}
            </StyledSider>
            <StyledContent>
              <StyledFoldersNav>
                <Breadcrumb
                  items={[
                    { title: "Disc D:" },
                    ...(selectedItem ? [{ title: currentFolderName }] : []),
                  ]}
                />
                {selectedItemId && (
                  <StyledBackButton size="small" onClick={resetSelection}>
                    Back
                  </StyledBackButton>
                )}
              </StyledFoldersNav>

              {isLoading && <Loader />}

              {!isLoading && displayedItems.length === 0 && (
                <Empty
                  image={<EmptyPlaceholderIcon />}
                  styles={{
                    image: { height: 64 },
                    root: { margin: 40 },
                    description: {
                      fontSize: "14px",
                      color: colors.grey.dark,
                    },
                  }}
                  description="The folder is empty."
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
        </DnDContainer>
        <Footer />
      </WindowContainer>
      <FilePreview file={selectedFile} onClose={clearSelectedFile} />
    </WindowWrapper>
  );
};
