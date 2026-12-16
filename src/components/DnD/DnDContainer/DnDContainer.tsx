import { useCallback } from "react";
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  pointerWithin,
  type CollisionDetection,
  type DragEndEvent,
} from "@dnd-kit/core";
import { TDragData } from "../DnD.types";
import { canDrop } from "../DnD.utils";
import { IDndContainerProps } from "./DnDContainer.types";
import { DndOverlay } from "../DnDOverlay/DnDOverlay";

export const DnDContainer = ({ children, onMove }: IDndContainerProps) => {
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { distance: 8 } })
  );

  const collisionDetection: CollisionDetection = useCallback(
    (args) => pointerWithin(args),
    []
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      if (!over || active.id === over.id) return;

      const activeData = active.data.current as TDragData | undefined;
      const overData = over.data.current as TDragData | undefined;

      if (!activeData?.model || !overData?.model) return;
      if (!canDrop(activeData.model, overData.model)) return;

      onMove(activeData.model.getId(), overData.model.getId());
    },
    [onMove]
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetection}
      onDragEnd={handleDragEnd}
    >
      {children}
      <DragOverlay dropAnimation={null}>
        <DndOverlay />
      </DragOverlay>
    </DndContext>
  );
};
