import type { IItemGridProps } from "./ItemGrid.types";
import { GridContainer } from "./ItemGrid.styles";
import { ItemCard } from "../ItemCard/ItemCard";

export const ItemGrid = ({ items, onItemClick }: IItemGridProps) => {
  return (
    <GridContainer>
      {items.map((item) => (
        <ItemCard key={item.getId()} item={item} onClick={onItemClick} />
      ))}
    </GridContainer>
  );
};
