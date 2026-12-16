import { useDndContext } from "@dnd-kit/core";
import { TDragData, TDragOrigin } from "../DnD.types";
import { FileModel } from "../../../models/FileModel";

interface UseDnDResult {
  isDnDStarted: boolean;
  draggingModel: FileModel | undefined;
  origin: TDragOrigin | undefined;
}

export const useDnD = (): UseDnDResult => {
  const { active } = useDndContext();
  const data = active?.data.current as TDragData | undefined;

  return {
    isDnDStarted: Boolean(active),
    draggingModel: data?.model,
    origin: data?.origin,
  };
};
