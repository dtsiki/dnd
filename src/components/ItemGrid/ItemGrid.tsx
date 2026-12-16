import { DnDItem } from "../DnD/DnDItem/DnDItem";
import { DraggableItem } from "../DnD/DraggableItem/DraggableItem";
import { ItemCard } from "../ItemCard/ItemCard";
import { GridContainer } from "./ItemGrid.styles";
import { IItemGridProps } from "./ItemGrid.types";

export const ItemGrid = ({ items, onItemClick }: IItemGridProps) => (
  <GridContainer>
    {items.map((item) =>
      item.getType() === "folder" ? (
        <DnDItem key={item.getId()} model={item} origin="grid">
          <ItemCard item={item} onClick={onItemClick} />
        </DnDItem>
      ) : (
        <DraggableItem key={item.getId()} model={item} origin="grid">
          <ItemCard item={item} onClick={onItemClick} />
        </DraggableItem>
      )
    )}
  </GridContainer>
);
