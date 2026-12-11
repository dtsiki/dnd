import { CardContent, StyledCard } from "./ItemCard.styles";
import type { IItemCardProps } from "./ItemCard.types";
import { getIcon } from "./ItemCard.utils";

export const ItemCard = ({ item, onClick }: IItemCardProps) => {
  return (
    <StyledCard
      size="small"
      onClick={() => onClick?.(item)} // <-- Передаем весь item
    >
      <CardContent>
        {getIcon(item)}
        <span
          style={{
            fontWeight: 500,
            textAlign: "center",
            wordBreak: "break-word",
            fontSize: "13px",
          }}
        >
          {item.getName()}
        </span>
      </CardContent>
    </StyledCard>
  );
};
