import { RouterProvider } from "react-router";

import { router } from "./router/router";
import { ThemeProvider } from "@/features/theme-switch";

function App() {
  return (
    <ThemeProvider>
      {/* Toasters ... */}

      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
