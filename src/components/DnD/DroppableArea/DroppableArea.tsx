import { useMemo } from "react";
import { useDndContext, useDroppable } from "@dnd-kit/core";
import type { IDroppableAreaProps } from "./DroppableArea.types";
import { DroppableWrapper } from "./DroppableArea.styles";
import { canDrop } from "../../../utils/dnd";
import { TDragData } from "../DnD.types";

export const DroppableArea = ({ id, model, children }: IDroppableAreaProps) => {
  const { active } = useDndContext();
  const dragData = active?.data.current as TDragData | undefined;
  const isDragActive = Boolean(active);

  const { setNodeRef, isOver } = useDroppable({ id });

  const isDisabled = useMemo(() => {
    if (!dragData?.model || !model) return false;

    return !canDrop(dragData.model, model);
  }, [dragData, model]);

  return (
    <DroppableWrapper
      ref={setNodeRef}
      $isOver={isOver}
      $isDisabled={isDisabled}
      $isDragActive={isDragActive}
    >
      {children}
    </DroppableWrapper>
  );
};
