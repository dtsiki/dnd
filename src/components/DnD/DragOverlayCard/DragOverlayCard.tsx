import { colors } from "../../../styles/colors";
import { SidebarFileIcon } from "../../FileIcon/FileIcon";
import { Card, Title } from "./DragOverlayCard.styles";
import { IDragOverlayCardProps } from "./DragOverlayCard.types";

export const DragOverlayCard = ({ item }: IDragOverlayCardProps) => (
  <Card>
    <SidebarFileIcon item={item} color={colors.violet.ghost} />
    <Title>{item.getName()}</Title>
  </Card>
);
