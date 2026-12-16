import type { ReactNode } from "react";

export interface IDndContainerProps {
  children: ReactNode;
  /** Вызывается при успешном дропе: from - id перетаскиваемого, to - id цели */
  onMove: (fromId: string, toId: string) => void;
}
