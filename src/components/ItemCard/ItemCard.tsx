import { GridFileIcon } from "../FileIcon/FileIcon";
import { CardContent, StyledCard, CardTitle } from "./ItemCard.styles";
import type { IItemCardProps } from "./ItemCard.types";

export const ItemCard = ({ item, onClick }: IItemCardProps) => {
  return (
    <StyledCard size="small" onClick={() => onClick?.(item)}>
      <CardContent>
        <GridFileIcon item={item} />
        <CardTitle>{item.getFullName()}</CardTitle>
      </CardContent>
    </StyledCard>
  );
};
