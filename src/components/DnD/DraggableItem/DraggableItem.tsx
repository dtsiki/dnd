import { useEffect, useMemo, useRef } from "react";
import { useDndContext, useDraggable } from "@dnd-kit/core";
import type { IDraggableItemProps } from "./DraggableItem.types";
import { DraggableWrapper } from "./DraggableItem.styles";
import { TDragData } from "../DnD.types";

export const DraggableItem = ({
  model,
  origin,
  children,
}: IDraggableItemProps) => {
  const data = useMemo<TDragData>(() => ({ model, origin }), [model, origin]);
  const justDraggedRef = useRef(false);

  const { active } = useDndContext();
  const isDragActive = Boolean(active);

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `${origin}-${model.getId()}`,
    data,
  });

  useEffect(() => {
    if (isDragging) {
      justDraggedRef.current = true;
    } else if (justDraggedRef.current) {
      const timer = setTimeout(() => {
        justDraggedRef.current = false;
      }, 0);

      return () => clearTimeout(timer);
    }
  }, [isDragging]);

  return (
    <DraggableWrapper
      ref={setNodeRef}
      $isDragging={isDragging}
      $isDragActive={isDragActive}
      $isFolder={model.getType() === "folder"}
      onClickCapture={(e) => {
        if (justDraggedRef.current) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
      {...listeners}
      {...attributes}
    >
      {children}
    </DraggableWrapper>
  );
};
