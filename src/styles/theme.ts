import type { ThemeConfig } from "antd";
import { colors } from "./colors";

export const theme: ThemeConfig = {
  token: {
    fontFamily: "'Pixelify Sans', monospace",
    borderRadius: 0,
    colorPrimary: colors.black.default,
    colorBorder: colors.black.default,
    colorBgContainer: colors.white.default,
    colorBgBase: colors.grey.lighter,
  },
};
