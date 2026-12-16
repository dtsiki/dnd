import { useEffect } from "react";
import { StyledDragOverlay } from "./DnDOverlay.styles";
import { useDnD } from "../hooks/useDnD";
import { DragOverlayCard } from "../DragOverlayCard/DragOverlayCard";

export const DndOverlay = () => {
  const { isDnDStarted, draggingModel } = useDnD();

  useEffect(() => {
    if (isDnDStarted) {
      document.body.style.cursor = "grabbing";
    } else {
      document.body.style.cursor = "";
    }

    return () => {
      document.body.style.cursor = "";
    };
  }, [isDnDStarted]);

  if (!isDnDStarted || !draggingModel) return null;

  return (
    <StyledDragOverlay>
      <DragOverlayCard item={draggingModel} />
    </StyledDragOverlay>
  );
};
