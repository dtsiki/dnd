import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { ConfigProvider } from "antd";
import App from "./App.tsx";

import { GlobalStyles } from "./styles/GlobalStyles.tsx";
import { theme } from "./styles/theme.ts";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConfigProvider theme={theme}>
      <GlobalStyles />
      <App />
    </ConfigProvider>
  </StrictMode>
);
