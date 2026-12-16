import { DroppableArea } from "../DroppableArea/DroppableArea";
import { DraggableItem } from "../DraggableItem/DraggableItem";
import type { IDnDItemProps } from "./DnDItem.types";

export const DnDItem = ({ model, origin, children }: IDnDItemProps) => {
  const id = `${origin}-${model.getId()}`;

  return (
    <DroppableArea id={id} model={model}>
      <DraggableItem model={model} origin={origin}>
        {children}
      </DraggableItem>
    </DroppableArea>
  );
};
